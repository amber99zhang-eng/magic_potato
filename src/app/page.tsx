import PhoneFrame from '@/components/PhoneFrame';
import XHSHome from '@/components/XHSHome';

export default function Home() {
  return (
    <div className="desktop-container">
      <PhoneFrame>
        <XHSHome />
      </PhoneFrame>
    </div>
  );
}
