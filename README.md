# LISMS Virtual Lab

[四臂协同总览](https://tangji-nz.github.io/LISMS-Virtual-Lab/?demo=1&view=cell) · [自由行走](https://tangji-nz.github.io/LISMS-Virtual-Lab/) · [自动跟拍](https://tangji-nz.github.io/LISMS-Virtual-Lab/?demo=1) · [满台回送](https://tangji-nz.github.io/LISMS-Virtual-Lab/?demo=1&leg=return)

进入后，四台机械臂共用同一条产线时钟。按 **P** 切换自由行走和跟拍，按**空格**暂停或继续。跟拍时点**总览**可同时看见两台 ABB、KUKA、Franka 和两条输送线。总览链接从第 34.44 秒进入，便于直接观察四臂交错作业。再次切换镜头会保留进度和倍速。

[Explore the lab](https://tangji-nz.github.io/LISMS-Virtual-Lab/) or [watch all four robots](https://tangji-nz.github.io/LISMS-Virtual-Lab/?demo=1&view=cell). ABB 01 loads the loop, ABB 02 checks each bore, KUKA sorts the hubs and Franka installs a matching plug. After four hubs the cell removes the plugs and returns everything to its original location. Press **P** to switch between the follow camera and walking. **Space** pauses or resumes production. Choose **Overview** to see the whole cell, or select any robot to jump to its operation. This WebGL simulation runs entirely in the browser.

## 参观与对照

使用支持 WebGL 2 和硬件加速的浏览器。也可以将整个目录下载到本地后直接打开 `index.html`。页面右上角可切换中英文，照片中拍到的铭牌、标签和原始屏幕保留现场文字。

| 操作 | 功能 |
| --- | --- |
| WASD 或方向键，Shift | 行走、加速，手机使用左下角摇杆 |
| 拖动画面，Q 或 E，滚轮 | 环视、转向、缩放 |
| L，Esc | 开关自由环视、释放鼠标 |
| M，R | 选择 12 个机位或技术员办公室，回到 01 |
| V，B | 切换同视角 360° 照片，恢复对齐前的站位 |
| F，G | 查看面前的设备卡，开关机械臂的多视角高斯细节 |
| P，空格 | 切换自由行走与跟拍，暂停或继续产线 |
| 进度条、倍速、装配、回送 | 跟拍时拖到任意动作，选择 0.5、1、1.5 或 2 倍速度，或直接切换到对应工序的起点 |

全景只能从原机位观看。在其他位置按 V 会对齐到附近的机位，保留方向、俯仰和视野角。06 位于横移机构后方，07 位于输送环内。可点“返回通道”离开。07 也可以直接用移动键或摇杆返回。车间门靠近时会自动打开，便于连贯地漫游。实景照片保留拍摄时的原貌。查看全景时，仿真时间继续推进。进入跟拍会收起全景。跟拍时可拖动或用滚轮暂时调整视角，移动键可直接切回行走。

## 四臂生产循环

一轮 150 秒。四件轮毂和四个防护塞各有固定编号，颜色决定分拣行，编号决定具体料位。绿点表示工位正在执行动作，多盏同时亮起代表并行作业。先选装配或回送，再点机械臂名称，就能跳到它在该段的近景。暂停时也可逐个查看。

| 工位 | 装配段 · 0 至 77 秒 | 回送段 · 77 至 150 秒 |
| --- | --- | --- |
| 直线端 ABB 01 | [从顶升横移台取件，装至环线](https://tangji-nz.github.io/LISMS-Virtual-Lab/?demo=1&station=abb1) | [从环线取回轮毂，放回原托盘](https://tangji-nz.github.io/LISMS-Virtual-Lab/?demo=1&leg=return&station=abb1) |
| 靠窗 ABB 02 | [在后弯用通规检查中心孔](https://tangji-nz.github.io/LISMS-Virtual-Lab/?demo=1&station=abb2) | [用标准环复核量规](https://tangji-nz.github.io/LISMS-Virtual-Lab/?demo=1&leg=return&station=abb2) |
| KUKA KR 10 R1100-2 | [沿滑轨移动，按颜色分行放置](https://tangji-nz.github.io/LISMS-Virtual-Lab/?demo=1&station=kuka) | [取走已拆塞的轮毂，放回环线](https://tangji-nz.github.io/LISMS-Virtual-Lab/?demo=1&leg=return&station=kuka) |
| Franka Research 3 | [从工具台取同号防护塞，插入孔口](https://tangji-nz.github.io/LISMS-Virtual-Lab/?demo=1&station=franka) | [逐件拆塞，送回同号料座](https://tangji-nz.github.io/LISMS-Virtual-Lab/?demo=1&leg=return&station=franka) |

### 首件如何经过四个工位

下一件每隔 14 秒开始。前后两只载具沿蛇形环线同向步进，共用一个停靠节拍。

| 时间 | 动作 |
| --- | --- |
| 0–7.89 秒 | 直线输送机进料，横移叉接住抬起的托盘。ABB 01 取件并放到环线。同时，窗边 ABB 02 在标准环上做首次校验。 |
| 7.89–15.12 秒 | ABB 02 先在高处对位。12.18 秒环线停稳，量规垂直进入孔口。到达预定深度并对中后，指示灯转绿。量规抬起后环线才继续。 |
| 15.12–25.51 秒 | 环线抵达另一侧。KUKA 抓起轮毂，移至蓝色行的 01 位。Franka 同时准备 01 号塞。 |
| 25.58–32.55 秒 | KUKA 退出后，四位滑台斜移约 38 厘米并停稳。Franka 将防护塞插入中心孔，松爪并直线上抬，滑台回位。 |

### 满台回送

四个料位装配完毕后，按 04、03、02、01 的顺序回送。04 号空托盘还停在顶升台，这样不用另设托盘缓存区。Franka 取下防护塞，滑台退回 KUKA 一端。KUKA 接走轮毂时，Franka 可同时归还防护塞。环线经前弯回到 ABB 01，轮毂落回同号托盘后，直线双带反向步进。末件归位时，所有工件、塞子、载具、夹爪和镜头与下一轮的起点衔接。

**设计取舍**　用小滑台把工件送到 Franka 触及的范围，保留全景中的机械臂底座位置，也无需在过道增加回送带。代价是装配与回送共用设备，按批次切换。循环适合反复演示工序，回送和拆塞用于复位，实际出货产线可在装配后转到包装工位。

**工艺参考**　量孔工位参考 DIATEST 的[机器人自动测量](https://www.diatest.com/en/products/automated-measurement-and-complex-measurment-solutions/robot-supported-automatic-measurement/)及[量规技术手册](https://www.diatest.com/fileadmin/user_upload/Downloads/Produkte/en/DT_BMD-Tech-Hdb-EN_250417_online.pdf#page=27)。FR3 关节角和速度的基础检查使用 [Franka FCI 的关节参数](https://frankarobotics.github.io/docs/robot_specifications.html)。输送工序参考了 Dorner 的[顶升横移机构](https://www.dornerconveyors.com/wp-content/uploads/2025/10/Dorner_ERT_150_Man_1025a.pdf#page=22)和[可逆输送单元](https://www.dornerconveyors.com/wp-content/uploads/2025/10/Dorner_ERT_150_Man_1025a.pdf#page=8)。

**仿真边界**　顶升横移机构、量规、标准环、夹具、轮毂、塞子、指示灯和分拣滑台是演示工装。窗边 ABB 的型号未经确认，使用同系列替代网格。双带反向运行是仿真假设。工件为预设合格件，检测展示通规对中和插入深度，不输出真实孔径。动画按几何和时序计算，未连接实机控制器，也未模拟不合格件分流、载荷、摩擦、传感器延迟和安全联锁。尺寸及轨迹仅供可视化，不能用于下发作业或判断现场安全。

## 照片与三维场景的对应关系

| 机位 | 主要校核对象 |
| --- | --- |
| 01、06、07、08、12 | 机械臂基座、直线双轨、蛇形输送带、窗边斜撑、机床、控制柜、隔栏与装配台 |
| 02、09、10、11 | 两组电脑桌、椅子、柜体、推车、打印机和投影仪 |
| 04、05、11 | 入口通道、DM 监测桌、技术员办公室玻璃、车间共用墙与窗口 |
| 03 及车间外侧机位 | 观察窗、工具台、门扇、台钻、铣床和清洗区 |

- 根据多张全景中的共同特征、竖线与地面投影估计相机位姿，以吊顶模数和已知设备尺度约束比例。参考 [COLMAP 对共用相机位姿约束的说明](https://colmap.github.io/rigs.html)。每张全景仍只提供一个实际观察点。被遮挡的背面、窗外和车间内部部分深度只能估算。
- 独立网格保留行走时的视差。照片经透视校正后贴在设备面板、桌面和工具上。局部多视角高斯细节随 ABB、KUKA 和 Franka 的各个连杆变换，运动时降低混合权重。窗边第二台 ABB 的型号仍未确认，外形使用同系列替代网格。
- 参考 [Three.js 金属度与粗糙度材质](https://threejs.org/docs/pages/MeshStandardMaterial.html) 和 [按粗糙度过滤的环境光](https://threejs.org/docs/pages/PMREMGenerator.html)，组合实景地面纹理、四轮离线间接光照、桌面与地坪遮蔽、12 个区域反射采样以及局部实时阴影。静态烘焙减少逐帧开销，设备移动时的间接光变化仍为近似。
- 照明校核在每个机位按 45° 间隔取八个方向，共 96 个视角。根据照片与渲染的亮度分布调整日光、灯光及不同材质的响应，再用机位正反向的画面复核。照片的自动曝光、白平衡和局部遮挡仍会影响对照。
- 09、10 和 12 的交叉视角用于区分接线面与操作面。工具架、接口、端子、键盘和手册取自全景中的局部图像。线束路径和零件背面按可见位置近似建模。
- 抓取、运输和释放按 [MoveIt 的分阶段抓放思路](https://moveit.picknik.ai/main/doc/tutorials/pick_and_place_with_moveit_task_constructor/pick_and_place_with_moveit_task_constructor.html) 划分。这里的几何逆运动学、运动曲线和工件归属切换均由网页本地计算，浏览器无需 ROS、MoveIt 或 COLMAP。

## 维护与测试

`placement.js`、`architecture.js`、`installation.js`、`refinements.js` 和 `instruments.js` 定义布局与设备细节。`mechanics.js` 读取 `models/joints.js` 中的局部关节轴、网格区间和表面遮蔽。`line.js`、`production.js` 与 `stations.js` 共用一条时间轴。`demo.js` 控制整线总览、跟拍和播放。`walk.js` 负责机位、全景和交互。

用 Node.js 运行 `node tests/cycle.cjs`，无需安装依赖。测试每 5 毫秒采样，检查关节数值、夹爪朝向、工件与载具对齐、48 次交接（轮毂 32 次、防护塞 16 次）、两次标准环校验、四次量孔、插入方向、滑台避让、双带换向、环线方向、四个料位、进料灯、乱序拖动与循环衔接。另以五种窗口尺寸检查总览中的工具和工件是否可见，以及跟拍取景和首尾机位。浏览器还需单独验证画面、设备性能及切换全景。低性能设备可使用 [关闭局部高斯层的版本](https://tangji-nz.github.io/LISMS-Virtual-Lab/?mesh)。

GitHub Pages 从 `main` 分支根目录发布。保留 `.nojekyll`、资源、源文件和所有许可证。修改脚本后更新 `index.html` 中的资源版本号以刷新缓存。

## 来源与许可

- LISMS 实验室的 12 张全景、设备卡和衍生照片纹理保留原有权利。对应原始编号依次为 0061、0030、0072、0059、0058、0066、0068、0062、0027、0026、0071、0067。
- [Three.js 许可](THREE-LICENSE.txt) 和 [机械臂网格来源、版本及许可](models/NOTICE.md) 随项目提供。
- 环境材质取自 ambientCG 的 [CC0 素材](https://docs.ambientcg.com/license/)，包括 [Terrazzo001](https://ambientcg.com/a/Terrazzo001) 的地面法线，以及 [Plaster001](https://ambientcg.com/a/Plaster001)、[Metal032](https://ambientcg.com/a/Metal032)、[Wood049](https://ambientcg.com/a/Wood049) 和 [Fabric030](https://ambientcg.com/a/Fabric030)。为减少传输量，这些材质贴图已转成 WebP。
