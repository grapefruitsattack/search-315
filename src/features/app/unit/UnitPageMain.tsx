'use client'
import React from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import singingMaster from '@/data/singingMaster.json';
import IdolBlock from "@/features/common/components/IdolBlock";
import IdolBadge from "@/features/common/components/IdolBadge";
import {ShareModalButton} from "@/features/app/shareModal/ShareModalButton";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { User } from "lucide-react";


export default function UnitPageMain({ unitId, type }
  : { unitId: string; type: string; }) 
{
  const unitName:string = singingMaster.find(data => data.singingInfoId === unitId)?.singingInfoName||'';
  const url = singingMaster.find(data => data.singingInfoId === unitId)?.url;
  const color = singingMaster.find(data => data.singingInfoId === unitId)?.color;
  const colorStr:string = color ===undefined ?'' : color;

  //ユニットメンバー取得
  const unitmember: {id:string,url:string}[] 
    = singingMaster.filter(data=>data.personFlg===1 && data.singingInfoId.substring(0, 3)===unitId.substring(0, 3))
    .map(data=>{ return {id:data.singingInfoId,url:data.url} });


  return (
    <>

    <section className="px-2 mobileS:px-12 lg:px-24 bg-white lg:max-w-[1500px] lg:m-auto">
      {/* タイトル */}
      <div className={`
      relative 
      after:content-[' '] after:absolute after:right-[-10px] after:bottom-[-20%] w-fit
      mb-8
      after:bg-[#`+colorStr+`] after:w-full after:h-[35%] after:z-0`}>
        <p className={`
        tablet:text-5xl text-5xl
        font-semibold 
        z-20 relative
        `}>
        {unitName}
        </p>
      </div>

      {/* 詳細 */}
      <div className='
          grid grid-cols-1 mt-4 gap-y-[5px] 
          lg:w-1/2 pb-4
      '>
        <div 
            className={`
            lg:w-auto inline-block row-span-1 lg:pr-2 pr-1 h-8
            `}
        >
          <ShareModalButton
            buttonText="このページをシェア"
            initTabId="search315"
            tabs={[{
              id:'search315',
              title:'サーチ315',
              disabled:false,
              shareText:`「${unitName}」の楽曲情報・サブスク配信状況をチェック！ |  サーチサイコー\n#SideM #search315`,
              shareUrl:`https://search315.com/`+'unit/'+unitId
            }]}
          />
        </div>
      </div>
      <div  className="w-fit
          pt-2 pb-4 lg:text-base text-sm font-sans break-all
          "
      >
        <p>公式サイトユニット紹介：
          <a 
          className ="
          underline 
          text-slate-400
          hover:text-sky-300 
          fill-slate-500
          hover:fill-sky-500 
          "
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          >
            <span>
            {url} 
            <span className="pl-0.5">
            <svg className="inline-block" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20"><path d="M10 6V8H5V19H16V14H18V20C18 20.5523 17.5523 21 17 21H4C3.44772 21 3 20.5523 3 20V7C3 6.44772 3.44772 6 4 6H10ZM21 3V11H19L18.9999 6.413L11.2071 14.2071L9.79289 12.7929L17.5849 5H13V3H21Z"></path></svg>
            </span>
            </span>
          </a>
        </p>
      </div>
      <Accordion>
        <AccordionItem value="item-1">
          <AccordionTrigger className='hover:bg-gray-200 bg-gray-100'>
            <div 
                className="flex items-center
                  text-lg mobileL:text-xl w-full h-full
                  
                "
            >
              <User className="text-indigo-700"/>
              {'ユニットメンバー'}
            </div>
          </AccordionTrigger>
          <AccordionContent className=''>
            <div className='grid grid-cols-1 tablet:grid-cols-[auto_auto] mt-2 pb-8 grid text-center align-middle lg:mb-0 gap-0 tablet:gap-3 w-fit'>
              {unitmember.length===0 
                ?<></>
                :unitmember.map((result, index) => (
                  <React.Fragment key={result.id}>
                    <div className="w-fit tablet:w-auto h-fit" key={result.id+'_badge'}>
                      <IdolBadge 
                      id={result.id} 
                      size="mainpage"
                      useShortName={0}
                      />
                    </div>
                    <div 
                      key={result.id+'_link'}
                      className="w-fit h-fit mb-2 tablet:mb-0 pl-4 tablet:pl-0">
                      <a 
                      className ="
                      underline text-sm tablet:text-base
                      text-slate-400
                      hover:text-sky-300 
                      fill-slate-500
                      hover:fill-sky-500 
                      "
                      href={result.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      >
                        <span>
                        {'公式サイトアイドル紹介'} 
                        <span className="pl-0.5">
                        <svg className="inline-block w-[15px] h-[15px] tablet:w-[20px] tablet:h-[20px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M10 6V8H5V19H16V14H18V20C18 20.5523 17.5523 21 17 21H4C3.44772 21 3 20.5523 3 20V7C3 6.44772 3.44772 6 4 6H10ZM21 3V11H19L18.9999 6.413L11.2071 14.2071L9.79289 12.7929L17.5849 5H13V3H21Z"></path></svg>
                        </span>
                        </span>
                      </a>
                    </div>
                  </React.Fragment>
                ))
              }
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

    </section>



    </>
  );
}