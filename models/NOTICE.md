# LISMS robot meshes

These display assets were modified for the LISMS viewer in December 2026. The conversion script poses the links, simplifies geometry, assigns display colours and packs quantized indexed meshes into JavaScript. The viewer computes shading normals. Positions, attachments, cables and poses are estimates for visualization. The following terms apply to the corresponding assets.

## kr10.js

KUKA KR 10 R1100-2. Copyright 2025 KUKA Hungaria Kft. Apache License 2.0, see kr-license.txt.

[Robot description and meshes](https://github.com/kuka-ros/kuka_robot_descriptions/tree/HEAD/kuka_agilus_support/meshes/kr10_r1100_2/visual) from kuka_agilus_support. Joint transforms based on urdf/kr10_r1100_2_macro.xacro. The linear track is modeled separately.

## fr3.js

Franka Research 3. Copyright 2023–2024 Franka Robotics GmbH. See fr-license.txt and the upstream NOTICE in this folder.

[FR3 meshes](https://github.com/frankarobotics/franka_description/tree/main/meshes/robots/fr3/visual) and [white hand](https://github.com/frankarobotics/franka_description/tree/main/meshes/robot_ee/franka_hand_white/visual). Hand selected by appearance.

## abb.js

ABB IRB 1300-11/0.9 from Robot Components. Copyright 2025 Arjen Deetman. Distributed under the GNU General Public License version 3 or later, without warranty. See abb-license.txt.

[Robot preset](https://github.com/RobotComponents/RobotComponents/blob/5776b1e07005361cf02c9f485dfa6ba07b7bb492/RobotComponents.ABB.Presets/Robots/IRB1300_11_090.cs) and IRB1300_11_090_link_0 through link_6 from the same revision of RobotComponents.ABB.Presets/Resources. The complete mesh inputs are in source/abb0.txt through abb6.txt with the reference preset in abb.cs. The conversion code in source/convert.py is provided under GPL-3.0-or-later. To regenerate, run the following in models/source with Python 3 in a virtual environment, then copy the resulting abb.js one directory up.

```
python -m pip install numpy scipy pyyaml rhino3dm==9.2.0 fast-simplification==0.2.0
python convert.py abb
```

Keep the source directory and all notices with the distribution.

## joints.js

The December 2026 articulated viewer keeps the original packed meshes and adds a companion file with per-link vertex mappings, fitted pivots and baked local surface occlusion. Each portion of this companion data is distributed under the same terms as its corresponding robot above. The animation, tooling and slide travel are for visualization only.
