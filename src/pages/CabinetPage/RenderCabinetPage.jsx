import HeaderCabinet from './HeaderCabinet';
import FooterCabinet from './FooterCabinet';
import OnlineUsers from './StatsCabinet';

export default function CabinetPage() {
    return (
        <div>
            
            <HeaderCabinet />
            
            <OnlineUsers serverUrl="http://localhost:5173/Cabinet" />

            <FooterCabinet />
        </div>
    );
}
