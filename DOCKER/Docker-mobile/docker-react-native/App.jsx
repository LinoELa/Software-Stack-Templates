import React from 'react';
import {SafeAreaView, StatusBar} from 'react-native';
import {MemoBoard} from './src/components/MemoBoard';
import {palette} from './src/utils/theme';

function App() {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: palette.canvas}}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={palette.canvas}
      />
      <MemoBoard />
    </SafeAreaView>
  );
}

export default App;
