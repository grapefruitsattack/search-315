'use client'
import { useState } from "react";
import Link from "next/link";
import singingMaster from '@/data/singingMaster.json';
import songMaster from '@/data/songMaster.json';
import songInfoAsc from '@/data/songInfoAsc.json'
import type { SongMaster } from '@/data/types';
import SongCarousel from "@/features/common/components/SongCarousel";
import { Music2,ArrowRight } from "lucide-react";

export default function IdolMusic({ idolId }: { idolId: string }) {

  const idolName:string = singingMaster.find(data => data.singingInfoId === idolId)?.singingInfoName||'';
  //ソロ曲取得
  const soloSongInfos: string[] = songInfoAsc.filter(data => data.singingInfoId === idolId && data.type === 's').map(data=>data.songId);
  const soloSongs: SongMaster[] 
    = soloSongInfos.map(songid=>songMaster.find(data=>songid===data.songId && data.isSoloColle === 0 && data.isUnitColle === 0))
    .filter((item): item is SongMaster => typeof item == 'object').slice().reverse();
  const soloColleSongInfos: string[] = songInfoAsc.filter(data => data.singingInfoId === idolId && data.type === 'sver').map(data=>data.songId);
    const soloColleSongs: SongMaster[] 
  = soloColleSongInfos.map(songid=>songMaster.find(data=>songid===data.songId && data.isUnitColle === 0))
  .filter((item): item is SongMaster => typeof item == 'object').slice().reverse();
  //越境系曲取得
  const collaboSongInfos: string[] = songInfoAsc.filter(data => data.singingInfoId === idolId && ['c', 'cover', 't'].includes(data.type)).map(data=>data.songId);
  const collaboSongs: SongMaster[] 
    = collaboSongInfos.map(songid=>songMaster.find(data=>songid===data.songId))
    .filter((item): item is SongMaster => typeof item == 'object').slice().reverse();


    return (<>
      <div 
          className="
              text-2xl font-mono flex items-center w-full pl-1 pr-8
              after:h-[0.5px] after:grow after:bg-indigo-700/50 after:ml-[1rem] 
              text-base tablet:text-lg font-bold
          "
      >
        <Music2 className=" text-indigo-500 w-[20px]"  />
        {'ソロ曲'}
      </div>
      <div className="flex">
        <div className={`
          max-w-[700px] w-full
          px-0 mobileM:px-2
          
        `}>
        <SongCarousel carouselId={`${idolId}-solo`} songArray={soloSongs} displaySongCnt={5} displayArtist={false} useArtistBadge={0} displayReleaseDate={true}/>
        </div>
      </div>
      
      {collaboSongs.length===0 
        ?<></>
        :<>
          <div 
              className="
                  text-2xl font-mono flex items-center w-full pl-1 pr-8
                  after:h-[0.5px] after:grow after:bg-indigo-700/50 after:ml-[1rem] 
                  text-base tablet:text-lg font-bold
              "
          >
            <Music2 className=" text-indigo-500 w-[20px]"  />
            {'個人参加曲'}
          </div>
          <div className="flex">
            <div className={`
              max-w-[700px] w-full
              px-0 mobileM:px-2
              
            `}>
              <SongCarousel 
                carouselId={`${idolId}-collaboration`} songArray={collaboSongs} displaySongCnt={4} displayArtist={true} useArtistBadge={0} displayReleaseDate={true}
              />
            </div>
          </div>
        </>
      }
      {soloColleSongs.length===0 
        ?<></>
        :<>
          <div 
              className="
                  text-2xl font-mono flex items-center w-full pl-1 pr-8
                  after:h-[0.5px] after:grow after:bg-indigo-700/50 after:ml-[1rem] 
                  text-base tablet:text-lg font-bold
              "
          >
            <Music2 className=" text-indigo-500 w-[20px]"  />
            {'ソロVer'}
          </div>
          <div className="flex">
            <div className={`
              max-w-[700px] w-full
              px-0 mobileM:px-2
              
            `}>
              <SongCarousel carouselId={`${idolId}-solover`} songArray={soloColleSongs} displaySongCnt={5} displayArtist={false} useArtistBadge={0} displayReleaseDate={true} />
            </div>
          </div>
        </>
      }

  {/* 検索 */}
    <div className='flex mt-0 pr-2 tablet:pr-2 '>
      <Link
        className='
          flex flex-wrap py-1 ml-auto gap-1 px-2 tablet:px-5 rounded-full bg-gray-200 items-center w-fit h-fit
          font-mono text-xs mobileL:text-sm tablet:text-base 
          transition-all duration-300
          hover:ring-2 hover:ring-zinc-600 hover:ring-offset-2 hover:bg-zinc-200
          active:scale-90
        '
        href={{ pathname: '/search', query: {q: idolId}}}
      >
        <span className="font-bold">
        {idolName}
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