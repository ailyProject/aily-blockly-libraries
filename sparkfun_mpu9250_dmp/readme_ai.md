# SparkFun MPU-9250 DMP IMU

Blockly wrapper for the SparkFun MPU-9250 9-DoF IMU with DMP support.

## Library Info
- **Name**: @aily-project/lib-sparkfun-mpu9250-dmp
- **Version**: 0.0.11

## Block Definitions

| Block Type | Connection | Parameters (block.json order) | ABS Format | Generated Code |
|------------|------------|--------------------------|------------|----------------|
| `mpu9250_init` | Statement | VAR(field_input) | `mpu9250_init("imu")` | `imu.begin();` |
| `mpu9250_set_sensors` | Statement | VAR(field_variable), ACCEL(dropdown), GYRO(dropdown), COMPASS(dropdown) | `mpu9250_set_sensors($imu, "1", "1", "1")` | `imu.setSensors(INV_XYZ_ACCEL &#124; INV_XYZ_GYRO &#124; INV_XYZ_COMPASS);` |
| `mpu9250_set_gyro_fsr` | Statement | VAR(field_variable), FSR(dropdown) | `mpu9250_set_gyro_fsr($imu, "250")` | `imu.setGyroFSR(250);` |
| `mpu9250_set_accel_fsr` | Statement | VAR(field_variable), FSR(dropdown) | `mpu9250_set_accel_fsr($imu, "2")` | `imu.setAccelFSR(2);` |
| `mpu9250_set_lpf` | Statement | VAR(field_variable), LPF(dropdown) | `mpu9250_set_lpf($imu, "5")` | `imu.setLPF(5);` |
| `mpu9250_set_sample_rate` | Statement | VAR(field_variable), RATE(input_value) | `mpu9250_set_sample_rate($imu, math_number(0))` | `imu.setSampleRate(1);` |
| `mpu9250_data_ready` | Value | VAR(field_variable) | `mpu9250_data_ready($imu)` | `imu.dataReady()` |
| `mpu9250_update` | Statement | VAR(field_variable) | `mpu9250_update($imu)` | `imu.update(UPDATE_ACCEL &#124; UPDATE_GYRO &#124; UPDATE_COMPASS &#124; UPDATE_TEMP);` |
| `mpu9250_get_accel` | Value | VAR(field_variable), AXIS(dropdown) | `mpu9250_get_accel($imu, ax)` | `imu.ax` |
| `mpu9250_get_gyro` | Value | VAR(field_variable), AXIS(dropdown) | `mpu9250_get_gyro($imu, gx)` | `imu.gx` |
| `mpu9250_get_compass` | Value | VAR(field_variable), AXIS(dropdown) | `mpu9250_get_compass($imu, mx)` | `imu.mx` |
| `mpu9250_get_temperature` | Value | VAR(field_variable) | `mpu9250_get_temperature($imu)` | `imu.temperature` (signed Q16 °C) |

## Parameter Options

| Parameter | Values | Description |
|-----------|--------|-------------|
| ACCEL | 1, 0 | mpu9250_set_sensors |
| GYRO | 1, 0 | mpu9250_set_sensors |
| COMPASS | 1, 0 | mpu9250_set_sensors |
| FSR | 250, 500, 1000, 2000 | mpu9250_set_gyro_fsr |
| FSR | 2, 4, 8, 16 | mpu9250_set_accel_fsr |
| LPF | 5, 10, 20, 42, 98, 188 | mpu9250_set_lpf |
| AXIS | ax, ay, az | mpu9250_get_accel |
| AXIS | gx, gy, gz | mpu9250_get_gyro |
| AXIS | mx, my, mz | mpu9250_get_compass |

## ABS Examples

### Basic Usage
```
arduino_setup()
    mpu9250_init("imu")
    serial_begin(Serial, 9600)

arduino_loop()
    serial_println(Serial, mpu9250_data_ready($imu))
    time_delay(math_number(1000))
```

## Notes

1. **Variable**: `mpu9250_init("varName", ...)` creates variable `$varName`; pass `$varName` directly to `field_variable` slots; use `variables_get($varName)` only for `input_value` slots.
2. **Parameter order**: ABS parameters follow `block.json` args order.
3. **Input values**: use `math_number(n)`, `text("s")`, `logic_boolean(TRUE/FALSE)`, variables, or nested value blocks.

FIFO 积木包括 mpu9250_fifo_configure、mpu9250_fifo_reset、mpu9250_fifo_count 和 mpu9250_fifo_update。SOURCES 可选 both、accel、gyro、off。先判断是否有完整数据包，再检查读包状态是否为 0。mpu9250_dmp_load 返回 DMP 固件装载校验状态，每次初始化后只装载一次。

DMP 原始运动包使用 mpu9250_dmp_begin(VAR, SOURCES, RATE) 启动，mpu9250_dmp_sources(VAR, SOURCES) 切换数据源，mpu9250_dmp_rate(VAR, RATE) 调整频率，mpu9250_dmp_update(VAR) 读取一包。四个积木都返回原库数值状态码，0 表示成功。SOURCES 可选 both、accel、gyro。RATE 为 1～200 Hz 的数值。运行时使用 mpu9250_fifo_count 检查字节数，单源至少 10，六轴至少 16，再读取包和相应的轴。

0.0.7 姿态积木：mpu9250_quat_begin(VAR, QUAT, SOURCES, RATE)、mpu9250_quat_sources(VAR, QUAT, SOURCES) 返回驱动状态。QUAT 可选 gyro 或 six，SOURCES 可选 none、accel、gyro、both。完整包分别需要 20、26、26、32 字节。mpu9250_dmp_update 成功后，mpu9250_quat_get(VAR, AXIS, FORMAT) 可读 qw/qx/qy/qz 的 q30 或 unit 值；mpu9250_euler_compute(VAR, UNIT) 使用 degrees 或 radians 更新角度，mpu9250_euler_get(VAR, AXIS) 读取 roll、pitch、yaw。航向为相对值。

0.0.8 增加计步器。mpu9250_ped_begin(VAR) 返回启动状态，mpu9250_ped_get(VAR, COUNTER) 读取 steps（步）或 time（毫秒），mpu9250_ped_set(VAR, COUNTER, VALUE) 设置相应计数器并返回状态。0 表示操作成功。步行时间向下取整到 20 ms，输入值限制到 32 位无符号范围。连续步态持续 5 秒后开始报告；可通过场景加速度控制改变运动。

0.0.9 增加 DMP 敲击检测。用 mpu9250_tap_begin 启动，mpu9250_tap_config 设置三轴阈值（mg/ms，0 禁用该轴）、最低次数（1～4）、最短间隔及连击窗口（ms）。两项操作均返回状态，0 为成功。轮询 FIFO 并用 mpu9250_dmp_update 读一包，再用 mpu9250_tap_available 检查新事件，mpu9250_tap_get 可读取方向或次数。读取方向或次数会消耗新事件标志，另一字段仍可读。方向 1～6 依次为 X+、X−、Y+、Y−、Z+、Z−。

0.0.10 增加横竖屏检测。mpu9250_orient_begin(VAR, RATE) 选择 1～200 Hz 输出并配置默认安装方向；mpu9250_orient_mount(VAR, MOUNT) 选择机身 X、Y、Z 各自对应的有符号芯片轴，包含 24 种直角安装方向。两项设置成功均返回 0。FIFO 有完整数据包时先调用 mpu9250_dmp_update，再用 mpu9250_orient_get 查看上次方向：0 竖屏、1 横屏、2 反向竖屏、3 反向横屏。平放时会保留已有方向。

0.0.11 新增 mpu9250_gyro_cal_begin(VAR, RATE)。启动成功返回 0。传感器静置约八秒后，DMP 从 FIFO 角速度中扣除零偏。使用 mpu9250_dmp_update 读取完整包，再读取三个陀螺轴；直接读取原始寄存器仍会包含零偏。
