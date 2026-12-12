import { ReadonlyURLSearchParams } from 'next/navigation';
import {getAllMediaWithCategoryArray,MEDIA} from '@/features/common/const/StoryInfoConst';
import singingMaster from '@/data/singingMaster.json';
import {CheckSingingInfoParm} from "@/features/common/utils/CheckSearchParm";

export class SearchMusicParams {
  order: string;
  andor: string;
  info: { [key: string]: boolean; };
  filter: { [key: string]: boolean; };
  selectorInfo: string|undefined;

  constructor(urlSearchParams : ReadonlyURLSearchParams) {
    const idols: string[] = singingMaster.filter(data=>data.personFlg===1).map(data=>data.singingInfoId);

    this.order = urlSearchParams.get('order') || 'desc';
    this.andor = urlSearchParams.get('andor') || 'or';

    const info: string[] = CheckSingingInfoParm(urlSearchParams.get('q')?.split(' ') || [],true);
    this.info ={};
    info.forEach(infoId=>{
      if(idols.includes(infoId)) {
        this.info[infoId] = true;
        this.info[infoId.substring(0, 3)+'00'] = true;
      };
    });

    const filter :string[] = urlSearchParams.get('f')?.split(' ') || [];
    this.filter ={};
    filter.forEach(data=>{
      this.filter[data] = true;
    });

    this.selectorInfo=undefined;
    if(info.length<=0){
      this.selectorInfo = '';
    }else if(info.length===1){
      this.selectorInfo = idols.includes(info[0])?info[0]:'';
    }else if(info.length>=2&&info.length<=5){
      const unitMember: string[] 
        = singingMaster.filter(data=>data.personFlg===1 && data.singingInfoId.substring(0, 3)===info[0].substring(0, 3))
          .map(data=>{ return data.singingInfoId });
      if(unitMember.length===info.length&&info.every((infoId) => unitMember.includes(infoId))){
        this.selectorInfo = info[0].substring(0, 3)+'00';
      }else{
        this.selectorInfo = '';
      }
    }
    

  };
}