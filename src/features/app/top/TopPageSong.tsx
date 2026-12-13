'use client'
import songMaster from '@/data/songMaster.json';
import subscSongs from '@/data/subscSongs.json';
import type { SongMaster } from '@/data/types';
import SongCarousel from "@/features/common/components/SongCarousel";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Music, ArrowRight } from "lucide-react";
import Link from 'next/link';

export default function TopPageSong({ }: { }) {

  const displaySongData = subscSongs.toReversed().slice(0,20).map((subscData=>songMaster.find(songData=>songData.songId===subscData.id))) as SongMaster[];

  return(<Card className="shadow-lg ">
    <CardHeader>
      <div 
        className="flex items-center w-full py-2 pl-4
          bg-gray-100 text-gray-700 mobileL:text-2xl mobileS:text-xl text-lg font-bold
          border-b "
      > 
        <Music className="mr-1 text-indigo-700" />
        {'サブスク新着楽曲'}
      </div>
    </CardHeader>
    <CardContent className='py-4'>
      <div className={`
        max-w-[700px] w-full
        px-0 tablet:px-2
      `}>
        <SongCarousel carouselId='toppage' songArray={displaySongData} displaySongCnt={4} displayArtist={true} useArtistBadge={2} displayReleaseDate={true} useBadgeShortName={1} />
      </div>
      <div className='flex mt-0 pr-2 tablet:pr-2'>
        <Link
          className='
            flex flex-wrap py-1 ml-auto  px-2 tablet:px-5 rounded-full bg-gray-200 items-center w-fit h-fit
            font-mono text-xs mobileL:text-sm tablet:text-base 
            transition-all duration-300
            hover:ring-2 hover:ring-zinc-600 hover:ring-offset-2 hover:bg-zinc-200
            active:scale-90
          '
          href={{ pathname: '/search', query: {f: 'sbsc'}}}
        >
          <span className='ml-1'>{'サブスク配信中の全'}</span>
          <span className='mx-[2px] font-bold'>{subscSongs.length}</span>
          <span className='mr-1'>{`曲を見る`}</span>
          <span className=''>
            <ArrowRight 
              className=' w-[22px] tablet:w-[24px]'
            />
          </span>
        </Link>
      </div>
    </CardContent>
  </Card>)
}