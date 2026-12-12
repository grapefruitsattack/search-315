'use client'
import { useEffect, useState } from "react";
import { usePathname, useSearchParams,useRouter } from "next/navigation";
import { SearchMusicParams } from '@/features/app/search/class/SearchMusicParams';
import SearchInfoCheckbox from "../SearchInfoCheckbox";
import SearchModalRadioButton from "../SearchModalRadioButton";
import SearchModalFilterCheckbox from "../SearchModalFilterCheckbox";
import { UseSearchLoading } from "@/features/app/search/provider/SearchLoadingProvider";
import singingMaster from '@/data/singingMaster.json';
import songInfoAsc from '@/data/songInfoAsc.json';
import type { UserChartData, DisplayUserChartData, SingingMaster } from '@/data/types';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowDown } from "lucide-react"

const SCROLL_AREA: string = 'searchMusicScrollArea';

function scrollTop(){
  const element = document.getElementById(SCROLL_AREA);
  if(element!==null)element.scrollTo({top:0,behavior:'smooth'});
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
}

export default function SearchMusicController({ firstIsOpen }: { firstIsOpen: boolean;}) {

  const { setLoading }= UseSearchLoading();
  const router = useRouter();
  const currentPath: string = usePathname();
  const urlSearchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(firstIsOpen);
  const [shouldScrollToInfo, setShouldScrollToInfo] = useState(false);
  useEffect(() => {
    setIsOpen(firstIsOpen);
  }, [firstIsOpen]);
  useEffect(() => {
    if (!isOpen) return;
    if (!shouldScrollToInfo) return;

    const timer = setTimeout(() => {

      const scrollAreaElement = document.getElementById('controllerScrollArea');
      const scrollTargetElement = document.getElementById('infoCheckBox');

      if (
        scrollAreaElement &&
        scrollTargetElement
      ) {
        const targetDOMRect = scrollTargetElement.getBoundingClientRect();
        const scrollAreaRect = scrollAreaElement.getBoundingClientRect();

        const targetTop = targetDOMRect.top - scrollAreaElement.getBoundingClientRect().top;

        scrollAreaElement.scrollTo({
          top: scrollAreaElement.scrollTop + targetTop,
          behavior: "smooth"
        });
        setShouldScrollToInfo(false)
      }
    }, 0);
    return () => clearTimeout(timer);

  }, [isOpen,shouldScrollToInfo]);
  
  const idols: SingingMaster[] = singingMaster.filter(data=>data.personFlg===1);
  const units: SingingMaster[] = singingMaster.filter(data=>data.personFlg===0);

  //useState設定
  const [params, setParams] = useState(new URLSearchParams(urlSearchParams.toString()));
  const [values, setValues] = useState(new SearchMusicParams(urlSearchParams));
  const [selectedUnit, setSelectedUnit] = useState(units.some((data)=>data.singingInfoId===values.selectorInfo)?values.selectorInfo:'');
  const [selectedIdol, setSelectedIdol] = useState(idols.some((data)=>data.singingInfoId===values.selectorInfo)?values.selectorInfo:'');

  //検索実行
  function search(value: SearchMusicParams){
    const workParam: URLSearchParams = createUrlSearchParm(value);
    workParam.delete('page');
    workParam.set('page','1');
    setLoading(true);
    router.push(currentPath + '?'  + decodeURIComponent(workParam.toString()));
    scrollTop();
  };
  //パラメータクリア関数
  function clearParam(): void {
    const newValue: SearchMusicParams = {andor:values['andor'],order:'desc',info:{},filter:{},selectorInfo:''}
    setValues(newValue);
    search(newValue);
    setSelectedUnit('');
    setSelectedIdol('');
  };
  function createUrlSearchParm(searchMusicParams:SearchMusicParams):URLSearchParams{
    const workParam: URLSearchParams = new URLSearchParams();
    if(searchMusicParams.andor!=='') workParam.set('andor',searchMusicParams.andor);
    const infoKeys = Object.keys(searchMusicParams.info).filter(str => idols.some(idolInfo=>idolInfo.singingInfoId===str)&&searchMusicParams.info[str]);
    if(infoKeys.length>0) workParam.set('q',infoKeys.join(' '));
    const filterKeys = Object.keys(searchMusicParams.filter).filter(str => searchMusicParams.filter[str]);
    if(filterKeys.length>0) workParam.set('f',filterKeys.join(' '));
    return workParam;
  }
  function switchAndOr(andor: string): void{
    const newValue: SearchMusicParams = { ...values, andor:andor };
    setValues(newValue);
    search(newValue);
  };
  function changeSearchParamsUnitInfo(infoId:string, onFlg: boolean): void {
    const unitAndMember: SingingMaster[] 
      = singingMaster.filter(data=>data.singingInfoId.substring(0, 3)===infoId.substring(0, 3))
      .map(data=>{ return data });
    const newValue: SearchMusicParams = {...values,
      info: {
        ...values.info,
        ...Object.fromEntries(
          unitAndMember.map(memberInfo => [memberInfo.singingInfoId, onFlg])
        ),
      }
      ,selectorInfo:undefined
    };
    setSelectedUnit('');
    setSelectedIdol('');
    setValues(newValue);
    search(newValue);
  };
  function changeSearchParamsInfo(infoId:string, onFlg: boolean): void {
    let valuesInfo = values.info;
    valuesInfo = {...valuesInfo,[infoId]:onFlg};
    if(onFlg){
      // ONになるとき → 所属ユニットをON
      valuesInfo = {
        ...valuesInfo
        ,[infoId.substring(0, 3)+'00']:onFlg};
    }else{
      // OFFになるとき → ユニットメンバーすべてがOFFのとき、所属ユニットもOFF
      const member: SingingMaster[] 
        = singingMaster.filter(data=>data.personFlg===1&&data.singingInfoId.substring(0, 3)===infoId.substring(0, 3))
        .map(data=>{ return data });
      let unitValid: boolean = false;
      for(const data of member){
        if(valuesInfo[data.singingInfoId]){
          unitValid = true;
          break;
        };
      };
      valuesInfo = {
        ...valuesInfo
        ,[infoId.substring(0, 3)+'00']:unitValid};
    }
    const newValue: SearchMusicParams = {...values,info:valuesInfo,selectorInfo:undefined};
    setSelectedUnit('');
    setSelectedIdol('');
    setValues(newValue);
    search(newValue);
  };
  function changeSearchParamsFilter(filterType:string, onFlg: boolean): void {
    let valuesFilter = values.filter;
    valuesFilter = {...valuesFilter,[filterType]:onFlg};
    const newValue: SearchMusicParams = {...values,filter:valuesFilter};
    setValues(newValue);
    search(newValue);
  };

  //OPENボタン用設定
  const searchTextArray: string[] = [];
  const searchParam :string[] = urlSearchParams.get('q')?.split(' ') || [];
  let searchText: string = '';
  singingMaster.forEach((data)=>{
    if(searchParam.includes(data.singingInfoId)){
      searchText = searchText + '　' + data.singingInfoName;
      searchTextArray.push(data.singingInfoName);
    };
  });
  searchText = searchText === ''?'　':searchText;

  //エラーツールチップ表示用
  const [tooltipOn, setTooltipOn] = useState<boolean>(false);
  //エラーチェック
  function errorCheck(): boolean {
    return true;
  }

  function controllerMain(){
    return(
    <>
      {/* 上部ボタン */}
      <div className="flex flex-col pc:flex-col pb-2 gap-2 tablet:gap-4 w-full min-w-0 max-w-full">
        
      <div className='flex flex-wrap p-1 gap-3 justify-center items-center'>
        <SearchModalFilterCheckbox 
            filterId="org" isValid={values.filter["org"]?'1':'0'} labelStr="オリジナル曲のみ表示（別Ver曲を非表示）"
            changeSearchParams={changeSearchParamsFilter} 
            onChange={() => values.filter["org"]} />
        <SearchModalFilterCheckbox 
            filterId="sbsc" isValid={values.filter["sbsc"]?'1':'0'} labelStr="サブスク対応曲のみ表示"
            changeSearchParams={changeSearchParamsFilter} 
            onChange={() => values.filter["sbsc"]} />
      </div>
        
        {/* ユニットアイドル選択 */}
        <div id='infoSelector' className={`flex flex-col`}>
          <div className="flex gap-3 pb-1">
            <div className="text-xs tablet:text-sm">ユニット・アイドル</div>
            <button
              className="text-sm bg-green-500 px-1 pt-[1px] rounded-sm"
              onClick={()=>{
                setIsOpen(true);
                setShouldScrollToInfo(true);
              }}
            >
              <div className="flex gap-[2px] text-sm text-white">
                {'カスタム検索'}
                <ArrowDown size={18} color="#ffffff" className="" />
              </div>
            </button>
          </div>
          <div className="flex flex-row flex-wrap gap-y-1 gap-x-2">
            <Select 
              name="select-unit" value={selectedUnit}
              onValueChange={(value)=>{
                setSelectedUnit(value);
                setSelectedIdol('');
                const unitAndMember: SingingMaster[] 
                  = singingMaster.filter(data=>data.singingInfoId.substring(0, 3)===value.substring(0, 3))
                  .map(data=>{ return data });
                const newValue: SearchMusicParams = {...values,
                  info: {
                    ...Object.fromEntries(
                      unitAndMember.map(memberInfo => [memberInfo.singingInfoId, true])
                    ),
                  },
                  andor:'or',
                  selectorInfo:value==='sidem'?'':value,
                };
                setValues(newValue);
                search(newValue);
              }}
              >
              <SelectTrigger className="w-[145px] mobileM:w-[150px] mobileL:w-[170px] h-[35px]">
                <SelectValue placeholder={'ユニット'} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem key={0} value={'sidem'}>{'全ユニット'}</SelectItem>
                {units.map((data, index) => (
                  <SelectItem key={index+1} value={data.singingInfoId}>{data.singingInfoName}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select name="select-idol"  value={selectedIdol}
              onValueChange={(value)=>{
                setSelectedIdol(value);
                setSelectedUnit('');
                const newValue: SearchMusicParams = {...values,info:{[value==='sidem'?'':value]:true},selectorInfo:value==='sidem'?'':value};
                setValues(newValue);
                search(newValue);
              }}
              >
              <SelectTrigger className="w-[145px] mobileM:w-[150px] mobileL:w-[170px] h-[35px]">
                <SelectValue placeholder={'アイドル'} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem key={0} value={'sidem'}>{'全アイドル'}</SelectItem>
                {idols.map((data, index) => (
                  <SelectItem key={index+1} value={data.singingInfoId}>{data.singingInfoName}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className={`${values.selectorInfo===undefined?'flex gap-3 py-1 text-sm text-red-700':'hidden'}`}>
            {'※カスタム検索適用中'}
          </div>
        </div>

        {/* ユニットアイドル選択 */}
        <div id='infoSelector' className={`flex flex-col`}>
          <div className="flex gap-3 pb-1">
            <div className="text-xs tablet:text-sm">楽曲タイプ</div>
          </div>
          <div className='flex flex-wrap p-1 gap-3 justify-center items-center'>
            <SearchModalFilterCheckbox 
                filterId="cover" isValid={values.filter["cover"]?'1':'0'} labelStr="カバー曲"
                changeSearchParams={changeSearchParamsFilter} 
                onChange={() => values.filter["cover"]} />
            <SearchModalFilterCheckbox 
                filterId="all" isValid={values.filter["all"]?'1':'0'} labelStr="全体曲"
                changeSearchParams={changeSearchParamsFilter} 
                onChange={() => values.filter["all"]} />
            <SearchModalFilterCheckbox 
                filterId="type" isValid={values.filter["type"]?'1':'0'} labelStr="属性曲"
                changeSearchParams={changeSearchParamsFilter} 
                onChange={() => values.filter["type"]} />
            <SearchModalFilterCheckbox 
                filterId="imas" isValid={values.filter["imas"]?'1':'0'} labelStr="アイマス合同曲"
                changeSearchParams={changeSearchParamsFilter} 
                onChange={() => values.filter["imas"]} />
            <SearchModalFilterCheckbox 
                filterId="prs" isValid={values.filter["prs"]?'1':'0'} labelStr="PRS"
                changeSearchParams={changeSearchParamsFilter} 
                onChange={() => values.filter["prs"]} />
            <SearchModalFilterCheckbox 
                filterId="psvote" isValid={values.filter["psvote"]?'1':'0'} labelStr="パッション投票"
                changeSearchParams={changeSearchParamsFilter} 
                onChange={() => values.filter["psvote"]} />
            <SearchModalFilterCheckbox 
                filterId="colle" isValid={values.filter["colle"]?'1':'0'} labelStr="ユニコレ・ソロコレ"
                changeSearchParams={changeSearchParamsFilter} 
                onChange={() => values.filter["colle"]} />
            <SearchModalFilterCheckbox 
                filterId="u" isValid={values.filter["u"]?'1':'0'} labelStr="ユニット曲"
                changeSearchParams={changeSearchParamsFilter} 
                onChange={() => values.filter["u"]} />
            <SearchModalFilterCheckbox 
                filterId="s" isValid={values.filter["s"]?'1':'0'} labelStr="ソロ曲"
                changeSearchParams={changeSearchParamsFilter} 
                onChange={() => values.filter["s"]} />
          </div>
        </div>

        <div className={`tablet:hidden w-full 
            mt-3 w-full rounded-lg
            border border-neutral-400
            py-1 text-sm font-medium
            bg-zinc-500 text-white
            transition-colors`}
          onClick={()=>setIsOpen(!isOpen)}
        >
          <p className="mx-auto w-fit">{isOpen?'閉じる':'さらに条件指定'}</p>
        </div>
        <div className={`${isOpen?' flex ':' hidden tablet:flex'}  flex-col`}>

          <div id='infoCheckBox' className={`grid grid-cols-1 gap-2 justify-center pt-4`}>
            <div className="flex gap-3">
              <div className="text-xs tablet:text-sm">ユニット・アイドル（カスタム）</div>
            </div>
            <SearchModalRadioButton
              radioName="radio-andor"
              data={[
                { filterId: "or", labelStr: "誰かが該当" },
                { filterId: "and", labelStr: "全員が該当" },
              ]}
              selectedId={values.andor}
              onChange={(id) => {switchAndOr(id||'or')}}
              changeSearchParams={(id) =>switchAndOr(id||'or')}
            />
              <div className='flex flex-wrap gap-1 pl-2 py-1 justify-center items-center border-t-2 border-l-4 border-JUP00'>
              <SearchInfoCheckbox 
                  unitPrefix="JUP" idolNum="00" isValid={values.info["JUP00"]}
                  onChange={(id,isValid) => {changeSearchParamsUnitInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="JUP" idolNum="01" isValid={values.info["JUP01"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="JUP" idolNum="02" isValid={values.info["JUP02"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="JUP" idolNum="03" isValid={values.info["JUP03"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              </div>
              <div className='flex flex-wrap gap-1 pl-2 py-1 justify-center items-center border-t-2 border-l-4 border-DRS00'>
              <SearchInfoCheckbox 
                  unitPrefix="DRS" idolNum="00" isValid={values.info["DRS00"]}
                  onChange={(id,isValid) => {changeSearchParamsUnitInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="DRS" idolNum="01" isValid={values.info["DRS01"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="DRS" idolNum="02" isValid={values.info["DRS02"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="DRS" idolNum="03" isValid={values.info["DRS03"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              </div>
              <div className='flex flex-wrap gap-1 pl-2 py-1 justify-center items-center border-t-2 border-l-4 border-ALT00'>
              <SearchInfoCheckbox 
                  unitPrefix="ALT" idolNum="00" isValid={values.info["ALT00"]}
                  onChange={(id,isValid) => {changeSearchParamsUnitInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="ALT" idolNum="01" isValid={values.info["ALT01"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="ALT" idolNum="02" isValid={values.info["ALT02"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              </div>
              <div className='flex flex-wrap gap-1 pl-2 py-1 justify-center items-center border-t-2 border-l-4 border-BEI00'>
              <SearchInfoCheckbox 
                  unitPrefix="BEI" idolNum="00" isValid={values.info["BEI00"]}
                  onChange={(id,isValid) => {changeSearchParamsUnitInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="BEI" idolNum="01" isValid={values.info["BEI01"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="BEI" idolNum="02" isValid={values.info["BEI02"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="BEI" idolNum="03" isValid={values.info["BEI03"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              </div>
              <div className='flex flex-wrap gap-1 pl-2 py-1 justify-center items-center border-t-2 border-l-4 border-DBL00'>
              <SearchInfoCheckbox 
                  unitPrefix="DBL" idolNum="00" isValid={values.info["DBL00"]}
                  onChange={(id,isValid) => {changeSearchParamsUnitInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="DBL" idolNum="01" isValid={values.info["DBL01"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="DBL" idolNum="02" isValid={values.info["DBL02"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              </div>
              <div className='flex flex-wrap gap-1 pl-2 py-1 justify-center items-center border-t-2 border-l-4 border-FRM00'>
              <SearchInfoCheckbox 
                  unitPrefix="FRM" idolNum="00" isValid={values.info["FRM00"]}
                  onChange={(id,isValid) => {changeSearchParamsUnitInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="FRM" idolNum="01" isValid={values.info["FRM01"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="FRM" idolNum="02" isValid={values.info["FRM02"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="FRM" idolNum="03" isValid={values.info["FRM03"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              </div>
              <div className='flex flex-wrap gap-1 pl-2 py-1 justify-center items-center border-t-2 border-l-4 border-SAI00'>
              <SearchInfoCheckbox 
                  unitPrefix="SAI" idolNum="00" isValid={values.info["SAI00"]}
                  onChange={(id,isValid) => {changeSearchParamsUnitInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="SAI" idolNum="01" isValid={values.info["SAI01"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="SAI" idolNum="02" isValid={values.info["SAI02"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="SAI" idolNum="03" isValid={values.info["SAI03"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              </div>
              <div className='flex flex-wrap gap-1 pl-2 py-1 justify-center items-center border-t-2 border-l-4 border-SSK00'>
              <SearchInfoCheckbox 
                  unitPrefix="SSK" idolNum="00" isValid={values.info["SSK00"]}
                  onChange={(id,isValid) => {changeSearchParamsUnitInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="SSK" idolNum="01" isValid={values.info["SSK01"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="SSK" idolNum="02" isValid={values.info["SSK02"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              </div>
              <div className='flex flex-wrap gap-1 pl-2 py-1 justify-center items-center border-t-2 border-l-4 border-HIJ00'>
              <SearchInfoCheckbox 
                  unitPrefix="HIJ" idolNum="00" isValid={values.info["HIJ00"]}
                  onChange={(id,isValid) => {changeSearchParamsUnitInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="HIJ" idolNum="01" isValid={values.info["HIJ01"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="HIJ" idolNum="02" isValid={values.info["HIJ02"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="HIJ" idolNum="03" isValid={values.info["HIJ03"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="HIJ" idolNum="04" isValid={values.info["HIJ04"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="HIJ" idolNum="05" isValid={values.info["HIJ05"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              </div>
              <div className='flex flex-wrap gap-1 pl-2 py-1 justify-center items-center border-t-2 border-l-4 border-CFP00'>
              <SearchInfoCheckbox 
                  unitPrefix="CFP" idolNum="00" isValid={values.info["CFP00"]}
                  onChange={(id,isValid) => {changeSearchParamsUnitInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="CFP" idolNum="01" isValid={values.info["CFP01"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="CFP" idolNum="02" isValid={values.info["CFP02"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="CFP" idolNum="03" isValid={values.info["CFP03"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="CFP" idolNum="04" isValid={values.info["CFP04"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="CFP" idolNum="05" isValid={values.info["CFP05"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              </div>
              <div className='flex flex-wrap gap-1 pl-2 py-1 justify-center items-center border-t-2 border-l-4 border-MFM00'>
              <SearchInfoCheckbox 
                  unitPrefix="MFM" idolNum="00" isValid={values.info["MFM00"]}
                  onChange={(id,isValid) => {changeSearchParamsUnitInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="MFM" idolNum="01" isValid={values.info["MFM01"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="MFM" idolNum="02" isValid={values.info["MFM02"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="MFM" idolNum="03" isValid={values.info["MFM03"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              </div>
              <div className='flex flex-wrap gap-1 pl-2 py-1 justify-center items-center border-t-2 border-l-4 border-SEM00'>
              <SearchInfoCheckbox 
                  unitPrefix="SEM" idolNum="00" isValid={values.info["SEM00"]}
                  onChange={(id,isValid) => {changeSearchParamsUnitInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="SEM" idolNum="01" isValid={values.info["SEM01"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="SEM" idolNum="02" isValid={values.info["SEM02"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="SEM" idolNum="03" isValid={values.info["SEM03"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              </div>
              <div className='flex flex-wrap gap-1 pl-2 py-1 justify-center items-center border-t-2 border-l-4 border-KGD00'>
              <SearchInfoCheckbox 
                  unitPrefix="KGD" idolNum="00" isValid={values.info["KGD00"]}
                  onChange={(id,isValid) => {changeSearchParamsUnitInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="KGD" idolNum="01" isValid={values.info["KGD01"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="KGD" idolNum="02" isValid={values.info["KGD02"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="KGD" idolNum="03" isValid={values.info["KGD03"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              </div>
              <div className='flex flex-wrap gap-1 pl-2 py-1 justify-center items-center border-t-2 border-l-4 border-FLG00'>
              <SearchInfoCheckbox 
                  unitPrefix="FLG" idolNum="00" isValid={values.info["FLG00"]}
                  onChange={(id,isValid) => {changeSearchParamsUnitInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="FLG" idolNum="01" isValid={values.info["FLG01"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="FLG" idolNum="02" isValid={values.info["FLG02"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="FLG" idolNum="03" isValid={values.info["FLG03"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              </div>
              <div className='flex flex-wrap gap-1 pl-2 py-1 justify-center items-center border-t-2 border-l-4 border-LGN00'>
              <SearchInfoCheckbox 
                  unitPrefix="LGN" idolNum="00" isValid={values.info["LGN00"]}
                  onChange={(id,isValid) => {changeSearchParamsUnitInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="LGN" idolNum="01" isValid={values.info["LGN01"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="LGN" idolNum="02" isValid={values.info["LGN02"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="LGN" idolNum="03" isValid={values.info["LGN03"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              </div>
              <div className='flex flex-wrap gap-1 pl-2 py-1 justify-center items-center border-t-2 border-l-4 border-CLF00'>
              <SearchInfoCheckbox 
                  unitPrefix="CLF" idolNum="00" isValid={values.info["CLF00"]}
                  onChange={(id,isValid) => {changeSearchParamsUnitInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="CLF" idolNum="01" isValid={values.info["CLF01"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="CLF" idolNum="02" isValid={values.info["CLF02"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              <SearchInfoCheckbox 
                  unitPrefix="CLF" idolNum="03" isValid={values.info["CLF03"]}
                  onChange={(id,isValid) => {changeSearchParamsInfo(id,isValid)}}
              />
              </div>
          </div>

        </div>

      </div>

    </>
    )
  }
    
  return (
    <>
      <div className='flex flex-row h-fit p-2 gap-4 rounded-t-xl border-2 border-zinc-400 bg-zinc-500 text-xl text-white'>
        検索フィルター
        <button 
          className="rounded-md px-1 ml-auto mr-2 bg-blue-300 text-sm font-bold text-zinc-900"
          onClick={()=>{
            clearParam();
          }}
          >
          条件クリア
        </button>
      </div>
      <div id='controllerScrollArea' className=' max-h-[70vh] overflow-y-scroll overflow-x-hidden p-2 rounded-b-xl border-b-2 border-x-2 border-zinc-400'>
        {controllerMain()}
      </div>
    </>
  );
};