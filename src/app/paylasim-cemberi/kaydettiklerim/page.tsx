import type {Metadata} from 'next';
import CircleFeed from '../../../components/community/CircleUI';
export default function Page(){return <><h2>Kaydettiklerim</h2><CircleFeed saved/> </>;}

export const metadata:Metadata={title:'Kaydettiklerim | GoldKozmos',robots:{index:false,follow:false}};
