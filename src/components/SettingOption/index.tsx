import { Switch, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { color } from '../../utils/color';
import { faRightLong } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import styles from './style';

type SettingOptionProps = {
  title?: string;
  icon?: any;
  go?: boolean;
  switchShow?: boolean;
  version?: string;
  onPress?: () => void;
};

const SettingOption = ({
  title,
  icon,
  go,
  switchShow,
  version,
  onPress,
}: SettingOptionProps) => {
  const [isEnabled, setIsEnabled] = useState(false);
  return (
    <View style={styles.container}>
      <View style={styles.firstContainer}>
        <FontAwesomeIcon icon={icon} size={22} color={color.darkGreen} />
        <Text style={styles.title}>{title}</Text>
      </View>
      {switchShow && (
        <Switch
          style={styles.switch}
          trackColor={{ false: color.lightGreen, true: color.darkGreen }}
          ios_backgroundColor={color.lightGreen}
          thumbColor={color.white}
          value={isEnabled}
          onValueChange={() => {
            setIsEnabled(!isEnabled);
          }}
        />
      )}
      {go && (
        <TouchableOpacity onPress={onPress}>
          <FontAwesomeIcon
            icon={faRightLong as IconProp}
            color={color.lightGrey}
            size={20}
          />
        </TouchableOpacity>
      )}
      {version && <Text style={styles.version}>{version}</Text>}
    </View>
  );
};

export default SettingOption;
