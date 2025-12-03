// App.js
import { StatusBar } from 'expo-status-bar';
import TabNavigation from './src/routes/tab';

export default function App() {
  return (
    <>
      <StatusBar style="auto" />
      <TabNavigation />
    </>
  );
}