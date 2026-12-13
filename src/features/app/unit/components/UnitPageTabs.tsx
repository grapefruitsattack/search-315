'use client';

import { useState, useEffect, useRef } from 'react';
import {
  MessageCircleWarning,
  Music,
  BookOpen,
  Sparkles,
  SquarePlay,
  MicVocal
} from 'lucide-react';
import singingMaster from '@/data/singingMaster.json';

const sections = [
  {
    id: 'unit-music',
    label: '楽曲',
    icon: Music,
  },
  {
    id: 'unit-video',
    label: '動画',
    icon: SquarePlay,
  },
  {
    id: 'unit-live',
    label: 'ライブ',
    icon: MicVocal,
  },
] as const;

type SectionId = typeof sections[number]['id'];

export default function UnitPageTabs({unitId}:{unitId:string}) {
  const unitInfo = singingMaster.find(data => data.singingInfoId === unitId);
  const unitName: string = unitInfo?.singingInfoName||'';
  const unitPrefix: string = unitId.substring(0, 3);
  const colorInfo = unitColors.find((data)=>data.id===unitPrefix);
  const bgColorCode = colorInfo?.bgColor||'';
  const textColorCode = colorInfo?.textColor||'';
  const borderColorCode = colorInfo?.bgColor||'';

  const [isSticky, setIsSticky] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = tabsRef.current;
    if (!element) return;

    const updateSticky = () => {
      const headerHeight =
        window.innerWidth < 1000
          ? window.innerWidth >= 768
            ? 66
            : 58
          : 0;

      setIsSticky(
        element.getBoundingClientRect().top <= headerHeight
      );
    };

    updateSticky();

    window.addEventListener('scroll', updateSticky, {
      passive: true,
    });

    window.addEventListener('resize', updateSticky);

    return () => {
      window.removeEventListener('scroll', updateSticky);
      window.removeEventListener('resize', updateSticky);
    };
  }, []);
  
  const scrollToSection = (id: SectionId) => {
    const element = document.getElementById(id);

    if (!element) return;

    const headerHeight =
      window.innerWidth < 1000
        ? window.innerWidth >= 768
          ? 66
          : 58
        : 0;
    const stickyTitleHeight :number =
      window.innerWidth < 1000
          ? 40
          : 36;

    const rect = element.getBoundingClientRect();

    window.scrollTo({
      top:
        window.scrollY +
        rect.top -
        headerHeight -
        (isSticky?stickyTitleHeight:0) -
        10 -
        48, // セクションナビ自身の高さ
      behavior: 'smooth',
    });
  };

  const [activeSection, setActiveSection] =
  useState<SectionId>('unit-music');

  useEffect(() => {
    const elements = sections
      .map(section =>
        document.getElementById(section.id)
      )
      .filter(
        (element): element is HTMLElement =>
          element !== null
      );

    const observer = new IntersectionObserver(
      entries => {
        const visibleEntries = entries
          .filter(entry => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top -
              b.boundingClientRect.top
          );

        const active =
          visibleEntries[0]?.target.id;

        if (active) {
          setActiveSection(
            active as SectionId
          );
        }
      },
      {
        rootMargin: '-120px 0px -60% 0px',
        threshold: 0,
      }
    );

    elements.forEach(element =>
      observer.observe(element)
    );

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="
        sticky
        top-[58px]
        tablet:top-[66px]
        lg:top-0
        z-40
        bg-white
        shadow-lg
      "
    >
      {/* ページタイトル */}
      <div
        className={`
          w-full pl-4
          overflow-hidden
          transition-all duration-200
          ${isSticky
            ? 'max-h-20 py-1'
            : 'max-h-0 py-0'
          }
        `}
        style={{
          backgroundColor: isSticky ? bgColorCode : 'transparent',
          color: textColorCode,
        }}
      >
        <h1 className="text-xl lg:text-2xl font-bold">
          {unitName}
        </h1>
      </div>

      {/* タブ固定状態の判定用 */}
      <div
        ref={tabsRef}
        className="absolute top-0 h-px w-full pointer-events-none"
      />

      {/* 既存のタブ */}
      <nav aria-label="ページ内ナビゲーション">
        <div className="flex w-full justify-center">
          <div className="flex w-full max-w-[2000px]">
            {sections.map((section) => {
              const Icon = section.icon;

              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => scrollToSection(section.id)}
                  className={`
                    flex flex-1 items-center justify-center
                    transition-all duration-300 border-2
                    ${
                      activeSection === section.id
                        ? 'font-bold text-zinc-50 bg-zinc-700'
                        : 'text-zinc-600 border-white bg-white'
                    }
                  `}
                >
                  <div className="
                    h-full w-fit flex flex-1
                    items-center justify-center gap-1
                    px-1 text-xs mobileL:text-base
                    py-3 mobileL:py-2
                  ">
                    <Icon className="
                      h-[19px] w-[19px]
                      tablet:h-[21px] tablet:w-[21px]
                    " />
                    <span>{section.label}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}

const unitColors =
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