# SparkFun MPU-9250 DMP IMU

Blockly wrapper for the SparkFun MPU-9250 9-DoF IMU with DMP support.

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-sparkfun-mpu9250-dmp |
| Version | 0.0.11 |
| Author | SparkFun |
| Source | N/A |
| License | Original license |

## Supported Boards

Arduino SAMD

## Description

Blockly wrapper for the SparkFun MPU-9250 9-DoF IMU with DMP support.

## Quick Start

1. Enable `@aily-project/lib-sparkfun-mpu9250-dmp` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

## Aily Simulator

OJ Nano（STM32F103C8）与 XIAO ESP32-S3 已验证 I²C 原始九轴、温度、磁场溢出及掉线恢复。Blockly 和 Coder 共用 MPU-9250 与 AK8963 模型。温度字段为有符号 Q16 摄氏度。原始 FIFO 和 DMP 镜像上传均可使用。

原始 FIFO 可从加速度计、陀螺仪或两者采样。单组每包 6 字节，六轴每包 12 字节。先检查可读字节数，再读取一包并检查返回状态；状态为 0 时，用现有轴积木读取数据。DMP 固件加载积木返回原库校验状态，加载本身不会启动融合计算。

0.0.6 增加 DMP 原始运动数据输出。初始化传感器后，用 DMP 启动积木选择加速度、角速度或六轴以及 1～200 Hz 的输出频率。运行中可切换数据源或修改 FIFO 频率。单源每包 10 字节，六轴每包 16 字节，均含原库启用的 4 字节手势字段。读取整包成功后用轴积木取值。积木频率会限制在 1～200 Hz，硬件按 200 Hz 时钟整数分频。手势事件待验。

0.0.7 增加姿态输出。三轴模式积分角速度；六轴模式还用重力校正俯仰和横滚。两种模式的航向均相对于起始姿态。启动后读取完整 FIFO 包，通过四元数积木取 W、X、Y、Z（有符号 Q30 或归一化浮点），或先计算欧拉角再读取 roll、pitch、yaw。可附带原始加速度和角速度。每包至少 20 字节，每增加一组原始轴再加 6 字节。仿真使用默认安装方向，动态融合响应为行为近似。

0.0.8 增加计步器。mpu9250_ped_begin(VAR) 返回启动状态，mpu9250_ped_get(VAR, COUNTER) 读取 steps（步）或 time（毫秒），mpu9250_ped_set(VAR, COUNTER, VALUE) 设置相应计数器并返回状态。0 表示操作成功。步行时间向下取整到 20 ms，输入值限制到 32 位无符号范围。连续步态持续 5 秒后开始报告；可通过场景加速度控制改变运动。

0.0.9 增加 DMP 敲击检测。用 mpu9250_tap_begin 启动，mpu9250_tap_config 设置三轴阈值（mg/ms，0 禁用该轴）、最低次数（1～4）、最短间隔及连击窗口（ms）。两项操作均返回状态，0 为成功。轮询 FIFO 并用 mpu9250_dmp_update 读一包，再用 mpu9250_tap_available 检查新事件，mpu9250_tap_get 可读取方向或次数。读取方向或次数会消耗新事件标志，另一字段仍可读。方向 1～6 依次为 X+、X−、Y+、Y−、Z+、Z−。

0.0.10 增加横竖屏检测。mpu9250_orient_begin(VAR, RATE) 选择 1～200 Hz 输出并配置默认安装方向；mpu9250_orient_mount(VAR, MOUNT) 选择机身 X、Y、Z 各自对应的有符号芯片轴，包含 24 种直角安装方向。两项设置成功均返回 0。FIFO 有完整数据包时先调用 mpu9250_dmp_update，再用 mpu9250_orient_get 查看上次方向：0 竖屏、1 横屏、2 反向竖屏、3 反向横屏。平放时会保留已有方向。

0.0.11 新增 mpu9250_gyro_cal_begin(VAR, RATE)。启动成功返回 0。传感器静置约八秒后，DMP 从 FIFO 角速度中扣除零偏。使用 mpu9250_dmp_update 读取完整包，再读取三个陀螺轴；直接读取原始寄存器仍会包含零偏。
