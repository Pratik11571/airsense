import Topbar from '@/components/common/Topbar';
import ArduinoConnect from '@/components/arduino/ArduinoConnect';

export default function Arduino() {
  return (
    <div className="flex flex-col h-full">
      <Topbar locationName="Arduino Integration" />
      <div className="flex-1 flex items-start justify-center pt-12 px-6 overflow-y-auto">
        <ArduinoConnect />
      </div>
    </div>
  );
}
