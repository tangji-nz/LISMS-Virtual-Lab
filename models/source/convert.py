# LISMS mesh conversion: read vendor mesh data, pose, simplify and pack for the offline viewer.
# Run from model-review with numpy scipy pyyaml rhino3dm fast-simplification installed.
from pathlib import Path
import sys, json,base64,xml.etree.ElementTree as E, yaml
sys.path.insert(0,'packages')
import numpy as np, rhino3dm, fast_simplification as fs
from scipy.spatial.transform import Rotation
def tr(xyz=(0,0,0),rpy=(0,0,0)):
 a=np.eye(4);a[:3,:3]=Rotation.from_euler('xyz',rpy).as_matrix();a[:3,3]=xyz
 return a
def spin(deg):return tr(rpy=[0,0,np.deg2rad(deg)])
def vec(s):return np.fromstring(s,sep=' ')
def origin(j):
 a=j.find('origin')
 return tr(vec(a.get('xyz')),vec(a.get('rpy'))) if a is not None else tr()
parts={}
def add(key,c,v,f,m):
 v=v@m[:3,:3].T+m[:3,3]
 v,indices=np.unique(v.round(6),axis=0,return_inverse=True)
 f=indices.flatten()[f]
 if key=='fr3' and len(f)>1300:v,f=fs.simplify(v,f.astype('int32'),target_reduction=.75)
 parts.setdefault(key,[]).append((c,v,f))
def load(name,key,m):
 d=E.parse(name+'.dae').getroot()
 for item in d.iter():item.tag=item.tag.split('}')[-1]
 byid={'#'+x.get('id'):x for x in d.iter() if x.get('id')}
 def visit(n,mat):
  for a in n.findall('matrix'):mat=mat@vec(a.text).reshape(4,4)
  for child in n.findall('node'):visit(child,mat)
  for inst in n.findall('instance_geometry'):
   g=byid[inst.get('url')]
   mats={a.get('symbol'):a.get('target') for a in inst.findall('.//instance_material')}
   for t in g.findall('.//triangles'):
    inp=t.findall('input')
    vert=next(a for a in inp if a.get('semantic')=='VERTEX')
    src=byid[vert.get('source')].find("input[@semantic='POSITION']")
    v=vec(byid[src.get('source')].find('float_array').text).reshape(-1,3)
    f=vec(t.find('p').text).astype(int).reshape(-1,1+max(int(e.get('offset')) for e in inp))[:,int(vert.get('offset'))].reshape(-1,3)
    effect=byid[byid[mats[t.get('material')]].find('instance_effect').get('url')]
    color=effect.find('.//diffuse/color')
    rgb=vec(color.text)[:3] if color is not None else np.ones(3)
    if key=='kr10':c=0xe86a22 if name!='link_6' and (np.mean(rgb)>.48 or rgb[0]>.74) else 0x30353b
    else:c=0xf6f3e9 if np.mean(rgb)>.62 else 0x303438 if np.mean(rgb)<.3 else 0x87969c
    if key=='fr3' and name in ('link3','link4','link5','link6') and c==0x303438:c=0xe9e6df
    add(key,c,v,f,mat)
 for n in d.findall('.//visual_scene/node'):visit(n,m)
def abb():
 # Robot Components IRB1300-11/0.9 link files, millimetres. Rigid display pose only.
 m=tr()
 for j in range(7):
  a=rhino3dm.CommonObject.Decode(json.loads(Path('abb%d.txt'%j).read_text()))
  v=np.array([[p.X,p.Y,p.Z] for p in a.Vertices])*.001
  f=np.array([[f.A,f.B,f.C,f.D] for f in a.Faces]);q=f[f[:,2]!=f[:,3]]
  f=np.vstack((f[:,:3],q[:,[2,3,0]]))
  if j in [2,3,5]:
   p,angle={2:([.05,0,.544],51),3:([.05,0,.969],-12),5:([.475,0,1.009],23)}[j]
   m=m@tr(p,[0,np.deg2rad(angle),0])@tr(-np.array(p))
  add('abb',0xf4f1e8 if j<6 else 0x292c30,v,f,m)
 print('abb flange',m@np.array([.565,0,1.009,1]))
def kuka():
 kr=E.parse('kr.xml')
 m=tr()
 joints=[j for j in kr.iter('joint') if j.get('type')=='revolute']
 for i,angle in enumerate([0,0,-61.5,65.7,0,28,0]):
  name='link_'+str(i) if i else 'base_link'
  if i:m=m@origin(joints[i-1])@spin(angle)
  link=next(l for l in kr.iter('link') if l.get('name','').endswith('}'+name))
  load(name,'kr10',m@origin(link.find('visual')))
  print(name,m[:3,3].round(3))
 print('kr flange',m@np.array([0,0,-.0285,1]))
def franka():
 kin=yaml.safe_load(Path('fr.yaml').read_text())
 m=tr()
 for i,a in enumerate([0,0,-23,0,-156,0,133,45,-45]):
  if i:
   r=kin['joint'+str(i)]['kinematic']
   m=m@tr([r[k] for k in ['x','y','z']],[r[k] for k in ['roll','pitch','yaw']])@spin(a)
  load('link%d'%i if i<8 else 'hand','fr3',m)
 for d in [-1,1]:load('finger','fr3',m@tr([0,.024*d,.0584])@spin(0 if d>0 else 180))
 print('fr hand',m[:3,3])
def pack(key):
 data=[]
 enc=lambda a:base64.b64encode(a.tobytes()).decode()
 for c in sorted(set(c for c,_,_ in parts[key])):
  vv=[];ff=[];n=0
  for color,v,f in parts[key]:
   if c!=color:continue
   vv.append(v);ff.append(f+n);n+=len(v)
  v=np.vstack(vv);f=np.vstack(ff)
  print(key,hex(c),v.min(0).round(3),v.max(0).round(3),len(v),len(f))
  assert n<65535
  data.append([c,enc(np.rint(v*20000).astype('<i2')),enc(f.astype('<u2'))])
 Path(key+'.js').write_text('// Converted and posed for LISMS. See models/NOTICE.md for attribution and terms.\nconst '+key+'Model='+json.dumps(data))
if __name__=='__main__':
 for key,fn in [('abb',abb),('kr10',kuka),('fr3',franka)]:
  if len(sys.argv)==1 or key in sys.argv:fn();pack(key)

