"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { SongMaster } from '@/data/types';
import SongList from "@/features/common/components/SongList";

export default function SongCarousel(
  { carouselId,songArray,displaySongCnt,displayArtist,useArtistBadge,displayReleaseDate,useBadgeShortName=0}
  : { carouselId:string,songArray: SongMaster[], displaySongCnt: number, displayArtist:boolean, useArtistBadge: number, displayReleaseDate:boolean, useBadgeShortName?:number, }
) {

  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  const displaySong: SongMaster[][] = songArray.reduce(
        (newarr, _, i) => (i % displaySongCnt ? newarr : [...newarr, songArray.slice(i, i + displaySongCnt)]),
        [] as SongMaster[][]
    );

  const storageKey = `song-carousel-${songArray.map(s => s.songId).join("-")}`;

  React.useEffect(() => {
    if (!api) return;

    const snapCount = api.scrollSnapList().length;
    setCount(snapCount);

    const tokenKey = "__backNavigationToken";
    const consumedKey = `__consumed-${storageKey}`;

    const token = Number(
      sessionStorage.getItem(tokenKey) ?? 0
    );

    const consumedToken = Number(
      sessionStorage.getItem(consumedKey) ?? 0
    );

    // 新しいブラウザバックが発生していた場合のみ復元
    const shouldRestore = token > consumedToken;

    const savedIndex = shouldRestore
      ? Number(sessionStorage.getItem(storageKey) ?? 0)
      : 0;

    const initialIndex = Math.min(
      Math.max(savedIndex, 0),
      Math.max(snapCount - 1, 0)
    );

    api.scrollTo(initialIndex, true);
    setCurrent(initialIndex + 1);

    if (shouldRestore) {
      sessionStorage.setItem(consumedKey, String(token));
    }

    const handleSelect = () => {
      const index = api.selectedScrollSnap();

      setCurrent(index + 1);

      sessionStorage.setItem(storageKey, String(index));
    };

    api.on("select", handleSelect);

    return () => {
      api.off("select", handleSelect);
    };
  }, [api, storageKey]);

  if(songArray.length<=displaySongCnt) {
    return(
      <div className="pt-1 pb-4">
        <div className={`
          items-start gap-y-0 gap-x-2 
          lg:grid grid 
          grid-cols-1 pt-1 pl-1
        `}>
          {songArray.map((result, index) => (
          <div className={``} key={result.songId}>
            <SongList
              key={result.songId}
              index={index} 
              songId={result.songId}
              displayArtist={displayArtist}
              useArtistBadge={useArtistBadge}
              displayArtwork={true}
              displayReleaseDate={displayReleaseDate}
              useBadgeShortName={useBadgeShortName}
            />
          </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto pt-1 pb-4">
      <Carousel className="w-full " setApi={setApi}
        opts={{
          loop: false,
          align: "start",
          containScroll: false,
        }}>
        <CarouselContent>
          {displaySong.map((data,mainIndex) => (
            <CarouselItem 
              className={`basis-[calc(100%-35px)] mr-auto ${mainIndex !== current - 1&&'opacity-50 pointer-events-none'}`} 
              key={mainIndex}
            >
              <div className={`
                items-start gap-y-0 gap-x-2 
                lg:grid grid 
                grid-cols-1 pt-1 pl-1
              `}>
                {data.map((result, index) => (
                <div className={``} key={result.songId}>
                  <SongList
                    key={result.songId}
                    index={index} 
                    songId={result.songId}
                    displayArtist={displayArtist}
                    useArtistBadge={useArtistBadge}
                    displayArtwork={true}
                    displayReleaseDate={displayReleaseDate}
                    useBadgeShortName={useBadgeShortName}
                  />
                </div>
                ))}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        
        <CarouselPrevious className={`${count===1?'collapse':'flex'} top-[calc(100%+0.5rem)] left-0 translate-y-0 ml-4 tablet:ml-0`} />
        <CarouselNext className={`${count===1?'collapse':'flex'} top-[calc(100%+0.5rem)] left-2 translate-x-full translate-y-0 ml-4 tablet:ml-0`} />
      </Carousel>
      <div className={`${count===1?'collapse':'flex'} my-2  mr-4 text-sm mobileM:text-base items-center justify-end gap-2`}>
        {`${current}/${count}`}
      </div>
    </div>
  );
}
