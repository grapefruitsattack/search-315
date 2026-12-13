'use client'
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import singingMaster from '@/data/singingMaster.json';
import songMaster from '@/data/songMaster.json';
import songInfoAsc from '@/data/songInfoAsc.json'
import type { SongMaster } from '@/data/types';
import SongCarousel from "@/features/common/components/SongCarousel";
import { Music2,ArrowRight } from "lucide-react";

export default function UnitMusic({ unitId }: { unitId: string; }) {

  const urlSearchParams = useSearchParams();
  const params = useSearchParams();
  params.get('m')

    const unitName:string = singingMaster.find(data => data.singingInfoId === unitId)?.singingInfoName||'';
    //ユニット曲取得
    const unitSongInfos: string[] = songInfoAsc.filter(data => data.singingInfoId === unitId && data.type === 'u').map(data=>data.songId);
    const unitSongs: SongMaster[] 
        = unitSongInfos.map(songid=>songMaster.find(data=>songid===data.songId && data.isSoloColle === 0 && data.isUnitColle === 0))
        .filter((item): item is SongMaster => typeof item == 'object').slice().reverse();
    //合同系曲取得
    const collaboUnitInfos: string[] = songInfoAsc.filter(data => data.singingInfoId === unitId && data.type === 'c').map(data=>data.songId);
    const collaboSongs: SongMaster[] 
        = collaboUnitInfos.map(songid=>songMaster.find(data=>songid===data.songId))
        .filter((item): item is SongMaster => typeof item == 'object').slice().reverse();
    //カバー曲
    const coverSongInfos: string[] = songInfoAsc.filter(data => data.singingInfoId === unitId && data.type === 'cover').map(data=>data.songId);
    const coverSongs: SongMaster[] 
        = coverSongInfos.map(songid=>songMaster.find(data=>songid===data.songId))
        .filter((item): item is SongMaster => typeof item == 'object').slice().reverse();
    //ユニコレ・ユニットバージョン曲取得
    const unitVerSongInfos: string[] = songInfoAsc.filter(data => data.singingInfoId === unitId && data.type === 'uver').map(data=>data.songId);
    const unitVerSongs: SongMaster[] 
        = unitVerSongInfos.map(songid=>songMaster.find(data=>songid===data.songId && data.isSoloColle === 0))
        .filter((item): item is SongMaster => typeof item == 'object').slice().reverse();

    return (<>
    <div 
      className="text-2xl font-mono flex items-center w-full pl-1 pr-8
        after:h-[0.5px] after:grow after:bg-indigo-700/50 after:ml-[1rem] 
        text-base tablet:text-lg font-bold"
    >
      <Music2 className=" text-indigo-500 w-[20px]"  />
      {'ユニット曲'}
    </div>
    <div className="flex">
      <div className={`
        max-w-[700px] w-full
        px-0 mobileM:px-2
        
      `}>
        <SongCarousel carouselId={`${unitId}-unit`} songArray={unitSongs} displaySongCnt={5} displayArtist={false} useArtistBadge={0} displayReleaseDate={true} />
      </div>
    </div>
    <div 
        className="
            text-2xl font-mono flex items-center w-full pl-1 pr-8
            after:h-[0.5px] after:grow after:bg-indigo-700/50 after:ml-[1rem] 
            text-base tablet:text-lg font-bold
        "
    >
      <Music2 className=" text-indigo-500 w-[20px]"  />
      {'ユニット合同曲'}
    </div>
    <div className="flex">
      <div className={`
        max-w-[700px] w-full
        px-0 mobileM:px-2
        
      `}>
        <SongCarousel carouselId={`${unitId}-collaboration`} songArray={collaboSongs} displaySongCnt={4} displayArtist={true} useArtistBadge={0} displayReleaseDate={true} />
      </div>
    </div>
    {coverSongs.length===0 
      ? <></>
      :
      <>
        <div 
            className="
                text-2xl font-mono flex items-center w-full pl-1 pr-8
                after:h-[0.5px] after:grow after:bg-indigo-700/50 after:ml-[1rem] 
                text-base tablet:text-lg font-bold
            "
        >
          <Music2 className=" text-indigo-500 w-[20px]"  />
          {'カバー曲'}
        </div>
        <div className="flex">
          <div className={`
            max-w-[700px] w-full
            px-0 mobileM:px-2
            
          `}>
            <SongCarousel carouselId={`${unitId}-cover`} songArray={coverSongs} displaySongCnt={5} displayArtist={false} useArtistBadge={0} displayReleaseDate={true} />
          </div>
        </div>
      </>
    }
    <div 
        className="
            text-2xl font-mono flex items-center w-full pl-1 pr-8
            after:h-[0.5px] after:grow after:bg-indigo-700/50 after:ml-[1rem] 
            text-base tablet:text-lg font-bold
        "
    >
      <Music2 className=" text-indigo-500 w-[20px]"  />
      {'ユニットVer'}
    </div>
    <div className="flex">
      <div className={`
        max-w-[700px] w-full
        px-0 mobileM:px-2
        
      `}>
        <SongCarousel carouselId={`${unitId}-unitver`} songArray={unitVerSongs} displaySongCnt={5} displayArtist={false} useArtistBadge={0} displayReleaseDate={true} />
      </div>
    </div>



  {/* 検索 */}
    <div className='flex mt-0 pr-2 tablet:pr-2'>
      <Link
        className='
          flex flex-wrap py-1 ml-auto gap-1 px-2 tablet:px-5 rounded-full bg-gray-200 items-center w-fit h-fit
          font-mono text-xs mobileL:text-sm tablet:text-base 
          transition-all duration-300
          hover:ring-2 hover:ring-zinc-600 hover:ring-offset-2 hover:bg-zinc-200
          active:scale-90
        '
        href={{ pathname: '/search', query: {q: unitId}}}
      >
        <span className="font-bold">
        {unitName}
        </span>
        <span className="">
        {'の他の楽曲を見つける'}
        </span>
        <span className=''>
          <ArrowRight 
            className=' w-[22px] tablet:w-[24px]'
          />
      </span>
      </Link>
    </div>
    </>);
}