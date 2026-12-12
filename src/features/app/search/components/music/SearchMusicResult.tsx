'use client'
import React from "react"
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { SongMaster } from '@/data/types';
import songInfoAsc from '@/data/songInfoAsc.json';
import CommonFooterContents from "@/features/common/components/common/CommonFooterContents";
import Pagination from "@/features/common/components/Pagination";
import SongList from "@/features/common/components/SongList";
import SearchSong from "@/features/common/utils/SearchSong";
import { ArrowUp, LoaderIcon } from "lucide-react";


const DISPLAY_CNT: number = 24;
const SCROLL_AREA: string = 'searchMusicScrollArea';

export default function SearchMusicResult({ searchParam }: { searchParam:{infoIdArray: string[]; filterArray: string[]; andor: string; order: string; page: number;} }) {

  const router = useRouter();
  const searchParams = useSearchParams();
  const search :string[] = searchParam.infoIdArray;
  const filters :string[] = searchParam.filterArray;

  const order :string = searchParam.order;
  const andor :string = searchParam.andor;
  const page :number = searchParam.page;

  const subscExists :number = Number(searchParams.get('subsc')) || 0;
  //サブスク過去Verクエリ対応
  if((subscExists===1) && (filters.includes('sbsc'))){
    filters.push('sbsc');
  };

  const songInfoDesc = songInfoAsc.slice().reverse();
  
  const results: SongMaster[] = SearchSong(
    search
    ,[]
    ,filters
    ,order === 'asc' ? songInfoAsc : songInfoDesc
    ,andor
  );
  const displayResults = results.slice(DISPLAY_CNT*(page-1),(DISPLAY_CNT*page));

  // ページネーション
  const maxPage: number = Math.ceil(results.length/DISPLAY_CNT);

  return (
  <>
    <div className={`mx-auto  gap-4 ${displayResults === null || displayResults.length<=0&&'hidden'}`}>
      <div id="topPagination_5" key="topPagination_5" className="tablet:hidden flex mx-auto"><Pagination totalPage={maxPage} maxDisplayNum={5} scrollAreaElementId={undefined} scrollTargetElementId="topPagination_5"/></div>
      <div id="topPagination_7" key="topPagination_7" className="tablet:flex hidden mx-auto"><Pagination totalPage={maxPage} maxDisplayNum={7} scrollAreaElementId={SCROLL_AREA} scrollTargetElementId="topPagination_7"/></div>
    </div>
    {/* ストーリー一覧 */}
    <div className="lg:flex px-2 mobileM:px-8 tablet:px-4 w-full">
      <div className="grid grid-flow-row-dense items-start gap-4 grid-cols-1 w-full">
        <>
        
          {displayResults === null || displayResults.length<=0 
          ?
          <div className="flex flex-col justify-center items-start ">
            {/* // TODO アラート化 */}
            <div>検索条件に該当する曲がありません</div>
            <div>検索条件を変更してください</div>
          </div>
          :displayResults.map((data, index) => (
          <SongList 
            key={index} 
            index={index}
            songId={data.songId} 
            displayArtist={true}
            displayArtwork={true}
            displayReleaseDate={true}
            useArtistBadge={1}
            useBadgeShortName={1}
            displayAlbum={true}
          />
          ))}
        </>
      </div>
    </div>
    <div className={`mx-auto  gap-4 ${displayResults === null || displayResults.length<=0&&'hidden'}`}>
      <div key='buttomPagination_5'id='buttomPagination_5' className="tablet:hidden flex mx-auto">
        <Pagination totalPage={maxPage} maxDisplayNum={5} scrollAreaElementId={undefined} scrollTargetElementId="topPagination_5"/>
      </div>
      <div key='buttomPagination_7' id='buttomPagination_7' className="tablet:flex hidden mx-auto">
        <Pagination totalPage={maxPage} maxDisplayNum={7} scrollAreaElementId={SCROLL_AREA} scrollTargetElementId="topPagination_7"/>
      </div>
    </div>
    <footer className='mt-24'>
      <div className="w-full  h-12">
        <button className="flex w-full h-full bg-indigo-200 
          transition-all duration-100
          hover:outline-indigo-400 hover:outline-4 
          outline-none outline-indigo-600/30 outline-offset-0"
          onClick={()=>{
            const element = document.getElementById(SCROLL_AREA);
            if(element!==null)element.scrollTo({top:0,behavior:'smooth'});
            window.scrollTo({
              top: 0,
              left: 0,
              behavior: "smooth",
            });
          }}
        >
          <div className="flex items-center m-auto text-xl font-bold text-indigo-600">
            <ArrowUp className="w-[28px] stroke-[3px] mr-1"/>
            {'ページの先頭へ'}
          </div>
        </button>
      </div>
      <CommonFooterContents />
    </footer>
  </>
  );
}