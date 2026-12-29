# LISMS Virtual Lab

[自由行走](https://tangji-nz.github.io/LISMS-Virtual-Lab/) · [自动跟拍](https://tangji-nz.github.io/LISMS-Virtual-Lab/?demo=1) · [从满台回送开始看](https://tangji-nz.github.io/LISMS-Virtual-Lab/?demo=1&leg=return)

进入后产线自动运行。按 **P** 或点右上角的**自动跟拍**即可跟随当前工件。再次切换会回到原来的站位和视角，产线继续运行。按**空格**或点暂停按钮可以停住产线，走近观察后再继续。

[Explore the lab](https://tangji-nz.github.io/LISMS-Virtual-Lab/) or [follow a complete cycle](https://tangji-nz.github.io/LISMS-Virtual-Lab/?demo=1). The cell starts automatically. **P** switches between walking and following. **Space** pauses or resumes the line. When all four rack pockets fill, KUKA loads the empty carriers. The loop keeps moving in one direction. ABB returns each part to its numbered pallet and the simulated twin belts index backwards. This is a WebGL 2 simulation with no connection to physical equipment.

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
| 进度条、倍速、分拣、回送 | 跟拍时拖到任意动作，选择 0.5、1、1.5 或 2 倍速度，或直接切换到对应工序的起点 |

全景只能从原机位观看。在其他位置按 V 会对齐到附近的机位，保留方向、俯仰和视野角。06 位于横移机构后方，07 位于输送环内。可点“返回通道”离开。07 也可以直接用移动键或摇杆返回。车间门靠近时会自动打开，便于连贯地漫游。实景照片保留拍摄时的原貌。查看全景时，仿真时间继续推进。进入跟拍会收起全景。跟拍时可拖动或用滚轮暂时调整视角，移动键可直接切回行走。

## 126 秒的连续循环

### 前 63 秒 · 分拣

每批有两件蓝色和两件橙色工件。两条线按工位节拍启停。ABB 处理下一件时，KUKA 可以同步处理上一件。以下是首件的时间，下一件间隔约 13.4 秒。

| 时间 | 动作 |
| --- | --- |
| 0–3.18 秒 | 双带输送机定位，顶升台抬起托盘，横移叉从侧面接料并送入 ABB 工作范围 |
| 3.18–7.89 秒 | ABB 夹紧、垂直提起、转向并放到蛇形环线的载具上。空托盘退回直线输送机 |
| 7.89–15.39 秒 | 环线按实际曲线长度推进半圈。相对的空载具同时返回上料点 |
| 15.39–19.88 秒 | KUKA 取件，配合滑轨将工件移至对应颜色的空料位，再松开夹爪 |
| 19.88–22.55 秒 | 夹具抬起，机械臂与滑台复位。料位指示灯显示已落位 |

### 后 63 秒 · 回送

04 号空托盘在最后一次分拣后正好停在顶升工位。因此按 **04 → 03 → 02 → 01** 的顺序回送，每件都能回到原托盘。工件、分拣位和直线托盘上的编号相互对应。桌面端小地图上的蓝点和橙点表示工件的当前位置。

| 回送开始后 | 04 号工件的路线 |
| --- | --- |
| 0–3 秒 | 分拣台满位，KUKA 沿滑轨移动，夹住 04 号工件 |
| 3–7.16 秒 | KUKA 放到环线空载具上，松开夹爪并退出 |
| 7.16–14.66 秒 | 载具保持原方向，沿前弯绕到 ABB，另一只空载具到达 KUKA |
| 14.66–18.83 秒 | 空托盘顶升并横移到位，ABB 取回工件并放在定位销上 |
| 18.83–22.73 秒 | 夹具退出，托盘横移、下降，双带反向步进。最后一件回送时多退回原来的进料距离 |

两台机械臂可以交错作业。环线每轮累计运行四圈。最后一块托盘就位时，工件、夹爪、滑轨、载具和镜头均与下一轮的起点衔接。页面只用一个时钟。切换镜头不会重放或漏掉一件产品。浏览器将标签页置于后台时可停止绘制，返回后按经过的时间显示当前工序。暂停时则保留原进度。

**设计取舍**　复用环线另一半和原有空托盘，通道里无需额外架设回送带。代价是同一对机械臂要承担两次搬运，分拣与回送分批执行。输送工序参考了 Dorner 的[顶升横移机构](https://www.dornerconveyors.com/wp-content/uploads/2025/10/Dorner_ERT_150_Man_1025a.pdf#page=22)和[可逆输送单元](https://www.dornerconveyors.com/wp-content/uploads/2025/10/Dorner_ERT_150_Man_1025a.pdf#page=8)。

**仿真边界**　顶升横移机构、夹具、工件、载具定位件、状态灯及四位分拣台为虚拟产线增设。双带可反向运行属于仿真假设，尚未核实现场设备是否支持。颜色和顺序由程序预设。动画不连接现场控制器，未模拟载荷、摩擦、传感器延迟及安全联锁。所有尺寸和轨迹只供可视化，不能用来下发作业或确认现场安全。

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

`placement.js`、`architecture.js`、`installation.js`、`refinements.js` 和 `instruments.js` 定义布局与设备细节。`mechanics.js` 读取 `models/joints.js` 中的局部关节轴、网格区间和表面遮蔽。`line.js` 与 `production.js` 共用一条时间轴。`demo.js` 控制跟拍和播放。`walk.js` 负责机位、全景和交互。

用 Node.js 运行 `node tests/cycle.cjs`，无需安装依赖。测试每 5 毫秒采样，检查关节数值、夹爪朝向、工件与载具对齐、32 次交接、双带换向、环线方向、四个料位、进料灯、乱序拖动与循环衔接。另以四种画面比例检查跟拍取景和首尾机位。浏览器还需单独验证画面、设备性能及切换全景。低性能设备可使用 [关闭局部高斯层的版本](https://tangji-nz.github.io/LISMS-Virtual-Lab/?mesh)。

GitHub Pages 从 `main` 分支根目录发布。保留 `.nojekyll`、资源、源文件和所有许可证。修改脚本后更新 `index.html` 中的资源版本号以刷新缓存。

## 来源与许可

- LISMS 实验室的 12 张全景、设备卡和衍生照片纹理保留原有权利。对应原始编号依次为 0061、0030、0072、0059、0058、0066、0068、0062、0027、0026、0071、0067。
- [Three.js 许可](THREE-LICENSE.txt) 和 [机械臂网格来源、版本及许可](models/NOTICE.md) 随项目提供。
- 环境材质取自 ambientCG 的 [CC0 素材](https://docs.ambientcg.com/license/)，包括 [Terrazzo001](https://ambientcg.com/a/Terrazzo001) 的地面法线，以及 [Plaster001](https://ambientcg.com/a/Plaster001)、[Metal032](https://ambientcg.com/a/Metal032)、[Wood049](https://ambientcg.com/a/Wood049) 和 [Fabric030](https://ambientcg.com/a/Fabric030)。为减少传输量，这些材质贴图已转成 WebP。
