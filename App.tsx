import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
// import { HelloWorldScreen } from './src/presentation/screens/HelloWorldScreen';
// import { CounterScreen } from './src/presentation/screens/CounterScreen';
import { PaperProvider } from 'react-native-paper';
// import { CounterM3Screen } from './src/presentation/screens/CounterM3Screen';
// import { DimesionScreen } from './src/presentation/screens/DimesionScreen';
// import { FlexScreen } from './src/presentation/screens/FlexDirectionScreen';
import { HomeworkScreen } from './src/presentation/screens/HomeworkScreen';

export const App = () => {
  return (
    <PaperProvider>
      <SafeAreaView style={{ flex: 1 }}>
        {/* <HelloWorldScreen name="Ragnar" /> */}
        {/* <CounterScreen /> */}
        {/* <CounterM3Screen /> */}
        {/* <DimesionScreen /> */}
        {/* <FlexScreen /> */}
        <HomeworkScreen />
      </SafeAreaView>
    </PaperProvider>
  );
};
