'use client'
import { useState } from 'react';
import Link from 'next/link';
import { useRouter, } from 'next/navigation'
import type { SingingMaster } from '@/data/types';
import singingMaster from '@/data/singingMaster.json';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  BookOpen, MessageSquareMore, ExternalLink, MessageCircleQuestion, Info, Sparkle, Music 
} from 'lucide-react';
 
export default function CommonMenu() {

  const router = useRouter();
  const units: SingingMaster[] = singingMaster.filter(data=>data.personFlg===0);
  const [isSelectorOpen, setIsSelectorOpen] = useState<boolean>(false);
  
  return (<>
    <div className='flex flex-col mt-6 gap-4 text-base'>
      {/* モバイル版ユニットページ */}
      <div className={`pc:hidden group text-zinc-900`}>
        <div
          className=' pr-4 flex w-full'
        >
          <Sparkle className='h-[25px] mr-1 text-teal-500' />
          <div 
            className='my-auto '
          >
            {'ユニットページ'}
          </div>
        </div>
        <div className='grid gap-1 ml-2 w-full text-sm align-middle'>
          {units.map((result, index) => {
            const unitPrefix: string = result.singingInfoId.substring(0, 3);
            const colorInfo = blockColors.find((data)=>data.id===unitPrefix);
            const bgColorCode = colorInfo?.bgColor||'';
            const textColorCode = colorInfo?.textColor||'';
            const borderColorCode = colorInfo?.bgColor||'';
            return(
              <Link 
                key={index}
                href={{ pathname: '/unit/'+result.singingInfoId }}
                style={{ '--bg-color': bgColorCode,'--text-color': textColorCode,'--border-color': borderColorCode, } as React.CSSProperties}
                className='w-full bg-[var(--bg-color)] text-[var(--text-color)] 
                  px-2 rounded py-1 font-bold
                  '
              >
                {result.singingInfoName}
              </Link>
            )
          })}
        </div>
      </div>
      {/* PC版ユニットページ */}
      <div className={`pc:block hidden group hover:text-zinc-900 text-zinc-500`}>
        <button
          className=' pr-4 flex w-full'
            onClick={()=>setIsSelectorOpen(!isSelectorOpen)}
        >
          <Sparkle className='h-[25px] mr-1 group-hover:text-teal-500 text-teal-400' />
          <div 
            className='my-auto '
          >
            {'ユニットページ'}
          </div>
        </button>
        <div className='ml-2'>
          <Select name="link-unit-page" 
            open={isSelectorOpen} 
            onOpenChange={()=>setIsSelectorOpen(!isSelectorOpen)}
            onValueChange={(value)=>router.push(`/unit/${value}`)}
          >
            <SelectTrigger className="w-[170px] h-[35px]">
              <SelectValue placeholder={'ユニットを選ぶ'} />
            </SelectTrigger>
            <SelectContent>
              {units.map((data, index) => (
                <SelectItem key={index+1} value={data.singingInfoId}>{data.singingInfoName}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <Link
        className='
          group pr-12 w-full flex hover:text-black text-zinc-700 
          rounded-xl bg-white py-2 px-2
          transition-all duration-300
          pc:bg-white bg-zinc-100
          hover:ring-2 hover:ring-zinc-500 hover:ring-offset-2 hover:bg-zinc-100
          active:scale-90
        '
        href={`/search`}
      >
        <Music className='h-[25px] mr-1 group-hover:text-rose-500 text-rose-400' />
        <div className='my-auto '>
          {'楽曲検索'}
        </div>
      </Link>
    </div>
    <div className='flex flex-col mt-8 gap-2 text-sm w-fit'>
      <Link className='
        w-full pr-4 flex hover:text-zinc-800 text-zinc-500 rounded px-1 py-1
        transition-all duration-300
        hover:ring-2 hover:ring-zinc-500 hover:ring-offset-2 
        active:scale-90
        '
        href={`/about`}
      >
        <Info className='h-[22px]  mr-1' />
        <div className='flex my-auto tracking-normal'>
          {'このサイトについて'}
        </div>
      </Link>
      <Link className='
        w-full pr-4 flex hover:text-zinc-800 text-zinc-500 rounded px-1 py-1
        transition-all duration-300
        hover:ring-2 hover:ring-zinc-500 hover:ring-offset-2 
        active:scale-90
        '
        href={`/about`}
      >
        <MessageCircleQuestion className='h-[22px]  mr-1' />
        <div className='flex my-auto tracking-normal'>
          {'Q&A'}
        </div>
      </Link>
      <Link className='
        w-full pr-4 flex hover:text-zinc-800 text-zinc-500 rounded px-1 py-1
        transition-all duration-300
        hover:ring-2 hover:ring-zinc-500 hover:ring-offset-2 
        active:scale-90
        '
        href={`/about`}
      >
        <MessageSquareMore className='h-[22px]  mr-1' />
        <div className='flex my-auto tracking-normal'>
          {'お問い合わせ'}
          <ExternalLink className='mt-auto' width="14" height="14"/>
        </div>
      </Link>
      <div>
        <Link className='
          w-full pr-4 flex hover:text-zinc-800 text-zinc-500 rounded px-1 py-1
          transition-all duration-300
          hover:ring-2 hover:ring-zinc-500 hover:ring-offset-2 
          active:scale-90
          '
          href={`/about`}
        >
          <svg className='h-[22px] mr-2' fill='currentColor' viewBox='0 0 160 160' version='1.1'  ><g transform='matrix(0.28948,0,0,0.28948,-54.705,-30.7703)'><path d='M256.418,188.976C248.558,188.944 240.758,190.308 233.379,193.013C220.308,197.613 209.533,205.888 201.091,217.802C193.02,229.329 188.977,242.195 188.977,256.409L188.977,508.89C188.977,527.332 195.52,543.29 208.576,556.732C222.032,569.803 237.99,576.331 256.418,576.331C275.259,576.331 291.204,569.803 304.274,556.747C317.73,543.291 324.441,527.332 324.441,508.89L324.441,462.983C324.584,453.04 334.824,455.655 340.01,462.983C349.691,479.76 372.36,494.119 394.193,494.119C416.026,494.119 438.005,482.196 448.375,462.983C452.304,458.354 463.377,450.455 464.52,462.983L464.52,508.89C464.52,527.332 471.047,543.29 484.104,556.732C497.574,569.803 513.511,576.331 531.953,576.331C550.78,576.331 566.739,569.803 579.809,556.747C593.265,543.291 599.977,527.332 599.977,508.89L599.977,256.409C599.977,242.195 595.752,229.329 587.309,217.802C579.224,205.874 568.653,197.613 555.597,193.013C547.912,190.314 540.228,188.976 532.543,188.976C511.788,188.976 494.301,197.046 480.073,213.188L411.636,293.281C410.107,294.438 405.006,303.247 394.178,303.247C383.379,303.247 378.868,294.439 377.325,293.296L308.297,213.188C294.47,197.046 277.173,188.976 256.418,188.976ZM682.904,188.983C666.763,188.983 652.926,194.748 641.404,206.271C630.261,217.413 624.691,231.054 624.691,247.196C624.691,263.338 630.261,277.174 641.404,288.697C652.926,299.839 666.763,305.41 682.904,305.41C699.046,305.41 712.88,299.839 724.412,288.697C735.935,277.174 741.693,263.338 741.693,247.196C741.693,231.054 735.935,217.413 724.412,206.271C712.88,194.748 699.046,188.983 682.904,188.983ZM683.473,316.947C667.331,316.947 653.495,322.713 641.972,334.236C630.449,345.768 624.691,359.602 624.691,375.744L624.691,518.118C624.691,534.259 630.449,548.095 641.972,559.618C653.504,570.761 667.341,576.331 683.473,576.331C699.624,576.331 713.27,570.761 724.412,559.618C735.935,548.095 741.693,534.259 741.693,518.118L741.693,375.744C741.693,359.593 735.935,345.759 724.412,334.236C713.261,322.713 699.614,316.947 683.473,316.947Z' /></g>
          </svg>
          <div className='flex my-auto tracking-normal'>
            {'公式Misskey'}
            <ExternalLink className='mt-auto' width="14" height="14"/>
          </div>
        </Link>
      </div>
    </div>
  </>)
}


const blockColors =
    [
        {
            id:'JUP',bgColor:'#80ed6f', textColor:'#003000',
            unitColors:[
                {id:'JUP01',borderColor:'#F14A4A'},
                {id:'JUP02',borderColor:'#87C010'},
                {id:'JUP03',borderColor:'#4757C9'},
            ]
        },
        {
            id:'DRS',bgColor:'#FFA90A', textColor:'#2e1d00',
            unitColors:[
                {id:'DRS01',borderColor:'#CC313B'},
                {id:'DRS02',borderColor:'#1767D9'},
                {id:'DRS03',borderColor:'#24AA2C'},
            ]
        },
        {
            id:'ALT',bgColor:'#F6F45E', textColor:'#2c2b00',
            unitColors:[
                {id:'ALT01',borderColor:'#A584E5'},
                {id:'ALT02',borderColor:'#225B9D'},
            ]
        },
        {
            id:'BEI',bgColor:'#66ddfa', textColor:'#002a35',
            unitColors:[
                {id:'BEI01',borderColor:'#309AC1'},
                {id:'BEI02',borderColor:'#54BC26'},
                {id:'BEI03',borderColor:'#E86D85'},
            ]
        },
        {
            id:'DBL',bgColor:'#F7D828', textColor:'#272100',
            unitColors:[
                {id:'DBL01',borderColor:'#F4BA07'},
                {id:'DBL02',borderColor:'#3BA12E'},
            ]
        },
        {
            id:'FRM',bgColor:'#338033', textColor:'#f6fff6',
            unitColors:[
                {id:'FRM01',borderColor:'#3696D0'},
                {id:'FRM02',borderColor:'#EF7A30'},
                {id:'FRM03',borderColor:'#7F9D1E'},
            ]
        },
        {
            id:'SAI',bgColor:'#7E31CC', textColor:'#faf5ff',
            unitColors:[
                {id:'SAI01',borderColor:'#E7B12C'},
                {id:'SAI02',borderColor:'#834DBD'},
                {id:'SAI03',borderColor:'#4C8DD0'},
            ]
        },
        {
            id:'HIJ',bgColor:'#FF0000', textColor:'#ffffff',
            unitColors:[
                {id:'HIJ01',borderColor:'#EC7B23'},
                {id:'HIJ02',borderColor:'#1B66CF'},
                {id:'HIJ03',borderColor:'#25B1BC'},
                {id:'HIJ04',borderColor:'#58C038'},
                {id:'HIJ05',borderColor:'#BF48A7'},
            ]
        },
        {
            id:'SSK',bgColor:'#D3DAE0', textColor:'#3a3a3b',
            unitColors:[
                {id:'SSK01',borderColor:'#E13E33'},
                {id:'SSK02',borderColor:'#334ABA'},
            ]
        },
        {
            id:'CFP',bgColor:'#CC66CC', textColor:'#FFFFFF',
            unitColors:[
                {id:'CFP01',borderColor:'#D1594C'},
                {id:'CFP02',borderColor:'#12967F'},
                {id:'CFP03',borderColor:'#6664C6'},
                {id:'CFP04',borderColor:'#CD9D2F'},
                {id:'CFP05',borderColor:'#EB64A0'},
            ]
        },
        {
            id:'MFM',bgColor:'#f5abd7', textColor:'#3d2432',
            unitColors:[
                {id:'MFM01',borderColor:'#484393'},
                {id:'MFM02',borderColor:'#E44635'},
                {id:'MFM03',borderColor:'#F28198'},
            ]
        },
        {
            id:'SEM',bgColor:'#ff08ce', textColor:'#ffffff',
            unitColors:[
                {id:'SEM01',borderColor:'#3B6FBC'},
                {id:'SEM02',borderColor:'#E1B21F'},
                {id:'SEM03',borderColor:'#EE8D2B'},
            ]
        },
        {
            id:'KGD',bgColor:'#4A4A4A', textColor:'#f8f8f8',
            unitColors:[
                {id:'KGD01',borderColor:'#344DCB'},
                {id:'KGD02',borderColor:'#EE972F'},
                {id:'KGD03',borderColor:'#CB3546'},
            ]
        },
        {
            id:'FLG',bgColor:'#3D51FF', textColor:'#FFFFFF',
            unitColors:[
                {id:'FLG01',borderColor:'#59C13B'},
                {id:'FLG02',borderColor:'#E34238'},
                {id:'FLG03',borderColor:'#D2931B'},
            ]
        },
        {
            id:'LGN',bgColor:'#6880A0', textColor:'#fafcff',
            unitColors:[
                {id:'LGN01',borderColor:'#192F5D'},
                {id:'LGN02',borderColor:'#3A782E'},
                {id:'LGN03',borderColor:'#21A1B4'},
            ]
        },
        {
            id:'CLF',bgColor:'rgb(2, 224, 206)', textColor:'#000000',
            unitColors:[
                {id:'CLF01',borderColor:'#2A92CF'},
                {id:'CLF02',borderColor:'#91BE1C'},
                {id:'CLF03',borderColor:'#D03743'},
            ]
        },
    ];