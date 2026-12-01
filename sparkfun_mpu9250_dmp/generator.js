function mpu9250EnsureLibrary(generator) {
  generator.addLibrary('Wire', '#include <Wire.h>');
  generator.addLibrary('MPU9250_DMP', '#include <SparkFunMPU9250-DMP.h>');
}

function mpu9250GetVar(block) {
  var field = block.getField('VAR');
  return field ? field.getText() : (block.getFieldValue('VAR') || 'imu');
}

function mpu9250AttachVar(block) {
  if (block._mpu9250VarAttached) return;
  block._mpu9250VarAttached = true;
  block._mpu9250VarLastName = block.getFieldValue('VAR') || 'imu';
  if (typeof registerVariableToBlockly === 'function') {
    registerVariableToBlockly(block._mpu9250VarLastName, 'MPU9250_DMP');
  }
  var field = block.getField('VAR');
  if (!field) return;
  var oldFinish = field.onFinishEditing_;
  field.onFinishEditing_ = function(newName) {
    if (typeof oldFinish === 'function') oldFinish.call(this, newName);
    if (newName && newName !== block._mpu9250VarLastName && typeof renameVariableInBlockly === 'function') {
      renameVariableInBlockly(block, block._mpu9250VarLastName, newName, 'MPU9250_DMP');
      block._mpu9250VarLastName = newName;
    }
  };
}

Arduino.forBlock['mpu9250_init'] = function(block, generator) {
  mpu9250AttachVar(block);
  mpu9250EnsureLibrary(generator);
  var varName = block.getFieldValue('VAR') || 'imu';
  generator.addVariable(varName, 'MPU9250_DMP ' + varName + ';');
  return varName + '.begin();\n';
};

Arduino.forBlock['mpu9250_set_sensors'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  var varName = mpu9250GetVar(block);
  var accel = block.getFieldValue('ACCEL') || '1';
  var gyro = block.getFieldValue('GYRO') || '1';
  var compass = block.getFieldValue('COMPASS') || '1';
  var sensors = [];
  if (accel === '1') sensors.push('INV_XYZ_ACCEL');
  if (gyro === '1') sensors.push('INV_XYZ_GYRO');
  if (compass === '1') sensors.push('INV_XYZ_COMPASS');
  var mask = sensors.length > 0 ? sensors.join(' | ') : '0';
  return varName + '.setSensors(' + mask + ');\n';
};

Arduino.forBlock['mpu9250_set_gyro_fsr'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  var varName = mpu9250GetVar(block);
  var fsr = block.getFieldValue('FSR') || '2000';
  return varName + '.setGyroFSR(' + fsr + ');\n';
};

Arduino.forBlock['mpu9250_set_accel_fsr'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  var varName = mpu9250GetVar(block);
  var fsr = block.getFieldValue('FSR') || '2';
  return varName + '.setAccelFSR(' + fsr + ');\n';
};

Arduino.forBlock['mpu9250_set_lpf'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  var varName = mpu9250GetVar(block);
  var lpf = block.getFieldValue('LPF') || '5';
  return varName + '.setLPF(' + lpf + ');\n';
};

Arduino.forBlock['mpu9250_set_sample_rate'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  var varName = mpu9250GetVar(block);
  var rate = generator.valueToCode(block, 'RATE', generator.ORDER_NONE) || '10';
  return varName + '.setSampleRate(' + rate + ');\n';
};

Arduino.forBlock['mpu9250_data_ready'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  return [mpu9250GetVar(block) + '.dataReady()', generator.ORDER_FUNCTION_CALL];
};

Arduino.forBlock['mpu9250_update'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  return mpu9250GetVar(block) + '.update(UPDATE_ACCEL | UPDATE_GYRO | UPDATE_COMPASS | UPDATE_TEMP);\n';
};

Arduino.forBlock['mpu9250_get_accel'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  var varName = mpu9250GetVar(block);
  var axis = block.getFieldValue('AXIS') || 'ax';
  return [varName + '.' + axis, generator.ORDER_MEMBER];
};

Arduino.forBlock['mpu9250_get_gyro'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  var varName = mpu9250GetVar(block);
  var axis = block.getFieldValue('AXIS') || 'gx';
  return [varName + '.' + axis, generator.ORDER_MEMBER];
};

Arduino.forBlock['mpu9250_get_compass'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  var varName = mpu9250GetVar(block);
  var axis = block.getFieldValue('AXIS') || 'mx';
  return [varName + '.' + axis, generator.ORDER_MEMBER];
};

Arduino.forBlock['mpu9250_get_temperature'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  return [mpu9250GetVar(block) + '.temperature', generator.ORDER_MEMBER];
};

Arduino.forBlock['mpu9250_fifo_configure'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  var masks = { both: 'INV_XYZ_ACCEL | INV_XYZ_GYRO', accel: 'INV_XYZ_ACCEL', gyro: 'INV_XYZ_GYRO', off: '0' };
  var sources = masks[block.getFieldValue('SOURCES')] || masks.both;
  return mpu9250GetVar(block) + '.configureFifo(' + sources + ');\n';
};

Arduino.forBlock['mpu9250_fifo_reset'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  return mpu9250GetVar(block) + '.resetFifo();\n';
};

Arduino.forBlock['mpu9250_fifo_count'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  return [mpu9250GetVar(block) + '.fifoAvailable()', generator.ORDER_FUNCTION_CALL];
};

Arduino.forBlock['mpu9250_fifo_update'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  return [mpu9250GetVar(block) + '.updateFifo()', generator.ORDER_FUNCTION_CALL];
};

Arduino.forBlock['mpu9250_dmp_load'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  return [mpu9250GetVar(block) + '.dmpLoad()', generator.ORDER_FUNCTION_CALL];
};

function mpu9250DmpSources(block) {
  var masks = {
    both: 'DMP_FEATURE_SEND_RAW_ACCEL | DMP_FEATURE_SEND_RAW_GYRO',
    accel: 'DMP_FEATURE_SEND_RAW_ACCEL',
    gyro: 'DMP_FEATURE_SEND_RAW_GYRO'
  };
  return masks[block.getFieldValue('SOURCES')] || masks.both;
}

function mpu9250DmpRate(block, generator) {
  // The stock rate setter divides by the supplied rate. Evaluate the expression once.
  generator.addFunction('mpu9250_dmp_rate_limit',
    'static unsigned short mpu9250DmpRateHz(long rate) { return rate < 1 ? 1 : (rate > 200 ? 200 : rate); }');
  var rate = generator.valueToCode(block, 'RATE', generator.ORDER_NONE) || '50';
  return 'mpu9250DmpRateHz(' + rate + ')';
}

Arduino.forBlock['mpu9250_dmp_begin'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  return [mpu9250GetVar(block) + '.dmpBegin(' + mpu9250DmpSources(block) + ', ' +
    mpu9250DmpRate(block, generator) + ')', generator.ORDER_FUNCTION_CALL];
};

Arduino.forBlock['mpu9250_dmp_sources'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  return [mpu9250GetVar(block) + '.dmpEnableFeatures(' + mpu9250DmpSources(block) + ')', generator.ORDER_FUNCTION_CALL];
};

Arduino.forBlock['mpu9250_dmp_rate'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  return [mpu9250GetVar(block) + '.dmpSetFifoRate(' + mpu9250DmpRate(block, generator) + ')', generator.ORDER_FUNCTION_CALL];
};

Arduino.forBlock['mpu9250_dmp_update'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  return [mpu9250GetVar(block) + '.dmpUpdateFifo()', generator.ORDER_FUNCTION_CALL];
};

function mpu9250QuaternionFeatures(block) {
  var attitude = block.getFieldValue('QUAT') === 'gyro' ? 'DMP_FEATURE_LP_QUAT' : 'DMP_FEATURE_6X_LP_QUAT';
  return block.getFieldValue('SOURCES') === 'none' ? attitude : attitude + ' | ' + mpu9250DmpSources(block);
}

Arduino.forBlock['mpu9250_quat_begin'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  return [mpu9250GetVar(block) + '.dmpBegin(' + mpu9250QuaternionFeatures(block) + ', ' +
    mpu9250DmpRate(block, generator) + ')', generator.ORDER_FUNCTION_CALL];
};

Arduino.forBlock['mpu9250_quat_sources'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  return [mpu9250GetVar(block) + '.dmpEnableFeatures(' + mpu9250QuaternionFeatures(block) + ')', generator.ORDER_FUNCTION_CALL];
};

Arduino.forBlock['mpu9250_quat_get'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  var imu = mpu9250GetVar(block);
  var field = imu + '.' + (block.getFieldValue('AXIS') || 'qw');
  if (block.getFieldValue('FORMAT') === 'unit') return [imu + '.calcQuat(' + field + ')', generator.ORDER_FUNCTION_CALL];
  return [field, generator.ORDER_MEMBER];
};

Arduino.forBlock['mpu9250_euler_compute'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  var degrees = block.getFieldValue('UNIT') !== 'radians';
  return mpu9250GetVar(block) + '.computeEulerAngles(' + degrees + ');\n';
};

Arduino.forBlock['mpu9250_euler_get'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  return [mpu9250GetVar(block) + '.' + (block.getFieldValue('AXIS') || 'roll'), generator.ORDER_MEMBER];
};

Arduino.forBlock['mpu9250_ped_begin'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  return [mpu9250GetVar(block) + '.dmpBegin(DMP_FEATURE_PEDOMETER, 50)', generator.ORDER_FUNCTION_CALL];
};

Arduino.forBlock['mpu9250_ped_get'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  var counter = block.getFieldValue('COUNTER') === 'time' ? 'Time' : 'Steps';
  return [mpu9250GetVar(block) + '.dmpGetPedometer' + counter + '()', generator.ORDER_FUNCTION_CALL];
};

Arduino.forBlock['mpu9250_ped_set'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  var counter = block.getFieldValue('COUNTER') === 'time' ? 'Time' : 'Steps';
  generator.addFunction('mpu9250_pedometer_uint32',
    'static unsigned long mpu9250PedometerU32(double v) { if (!(v > 0)) return 0; if (v >= 4294967295.0) return 0xffffffffUL; return (unsigned long)v; }');
  var value = generator.valueToCode(block, 'VALUE', generator.ORDER_NONE) || '0';
  return [mpu9250GetVar(block) + '.dmpSetPedometer' + counter + '(mpu9250PedometerU32(' + value + '))', generator.ORDER_FUNCTION_CALL];
};

Arduino.forBlock['mpu9250_tap_begin'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  var rate = generator.valueToCode(block, 'RATE', generator.ORDER_NONE) || '10';
  return [mpu9250GetVar(block) + '.dmpBegin(DMP_FEATURE_TAP, ' +
    mpu9250TapArgument(generator, rate, 1, 200) + ')', generator.ORDER_FUNCTION_CALL];
};

function mpu9250TapArgument(generator, expression, min, max) {
  generator.addFunction('mpu9250_tap_argument',
    'static unsigned short mpu9250TapLimit(double v, unsigned short lo, unsigned short hi) { if (!(v > lo)) return lo; if (v >= hi) return hi; return (unsigned short)v; }');
  return 'mpu9250TapLimit(' + expression + ', ' + min + ', ' + max + ')';
}

Arduino.forBlock['mpu9250_tap_config'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  var inputs = [['X', 0, 0, 1600], ['Y', 0, 0, 1600], ['Z', 100, 0, 1600],
    ['COUNT', 1, 1, 4], ['DEAD', 100, 0, 65535], ['MULTI', 1000, 0, 65535]];
  var args = inputs.map(function(input) {
    var expr = generator.valueToCode(block, input[0], generator.ORDER_NONE) || String(input[1]);
    return mpu9250TapArgument(generator, expr, input[2], input[3]);
  });
  return [mpu9250GetVar(block) + '.dmpSetTap(' + args.join(', ') + ')', generator.ORDER_FUNCTION_CALL];
};

Arduino.forBlock['mpu9250_tap_available'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  return [mpu9250GetVar(block) + '.tapAvailable()', generator.ORDER_FUNCTION_CALL];
};

Arduino.forBlock['mpu9250_tap_get'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  var method = block.getFieldValue('ITEM') === 'count' ? 'getTapCount' : 'getTapDir';
  return [mpu9250GetVar(block) + '.' + method + '()', generator.ORDER_FUNCTION_CALL];
};

Arduino.forBlock['mpu9250_orient_begin'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  generator.addFunction('mpu9250_start_orientation',
    'static int mpu9250StartOrientation(MPU9250_DMP &sensor, unsigned short rate) {\n' +
    '  int status = sensor.dmpBegin(DMP_FEATURE_ANDROID_ORIENT, rate);\n' +
    '  return status == INV_SUCCESS ? sensor.dmpSetOrientation() : status;\n}');
  return ['mpu9250StartOrientation(' + mpu9250GetVar(block) + ', ' +
    mpu9250DmpRate(block, generator) + ')', generator.ORDER_FUNCTION_CALL];
};

Arduino.forBlock['mpu9250_orient_mount'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  var setting = block.getFieldValue('MOUNT') || '1,2,3';
  if (!/^-?[1-3],-?[1-3],-?[1-3]$/.test(setting)) return ['INV_ERROR', generator.ORDER_ATOMIC];
  var axes = setting.split(',').map(Number);
  var x = Math.abs(axes[0]), y = Math.abs(axes[1]), z = Math.abs(axes[2]);
  if ((x-y)*(y-z)*(z-x)*axes[0]*axes[1]*axes[2] <= 0) return ['INV_ERROR', generator.ORDER_ATOMIC];
  var symbol = 'mpu9250Mount' + axes.map(function(v) { return (v < 0 ? 'N' : 'P') + Math.abs(v); }).join('');
  var entries = [];
  axes.forEach(function(axis) {
    for (var i = 1; i <= 3; i++) entries.push(Math.abs(axis) === i ? Math.sign(axis) : 0);
  });
  generator.addVariable(symbol, 'static const signed char ' + symbol + '[9] = {' + entries.join(', ') + '};');
  return [mpu9250GetVar(block) + '.dmpSetOrientation(' + symbol + ')', generator.ORDER_FUNCTION_CALL];
};

Arduino.forBlock['mpu9250_orient_get'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  return [mpu9250GetVar(block) + '.dmpGetOrientation()', generator.ORDER_FUNCTION_CALL];
};

Arduino.forBlock['mpu9250_gyro_cal_begin'] = function(block, generator) {
  mpu9250EnsureLibrary(generator);
  return [mpu9250GetVar(block) + '.dmpBegin(DMP_FEATURE_GYRO_CAL | DMP_FEATURE_SEND_CAL_GYRO, ' +
    mpu9250DmpRate(block, generator) + ')', generator.ORDER_FUNCTION_CALL];
};
