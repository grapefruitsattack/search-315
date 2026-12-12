import singingMaster from '@/data/singingMaster.json';
import { CATEGORY } from '@/features/common//const/StoryInfoConst'

export function CheckSingingInfoParm(infoIdParms: string[], excludeUnit: boolean): string[]
{
    const resultParams: string[] = [];
    const units = singingMaster.filter(data=>data.personFlg===0).map((data)=> data.singingInfoId);
    const idols = singingMaster.filter(data=>data.personFlg===1).map((data)=> data.singingInfoId);
    infoIdParms.forEach((infoId)=>{
      if(excludeUnit){
        if(units.includes(infoId)){
          resultParams.push(...idols.filter((idolStr)=>idolStr.substring(0, 3)===infoId.substring(0, 3)));
        }
      }else{
        if(units.includes(infoId)) resultParams.push(infoId);
      }
      if(idols.includes(infoId)) resultParams.push(infoId);
    });

    return Array.from(new Set(resultParams));
}
export function CheckStoryCategoryParm(categoryParms: string[]): string[]
{
    if(categoryParms.includes('comic')) categoryParms.push(...[CATEGORY.comicNomral.id,CATEGORY.comicSpecial.id]);
    
    type CategoryKey = keyof typeof CATEGORY;
    const keys: CategoryKey[] = Object.keys(CATEGORY) as CategoryKey[];
    const categoryIds: string[] = [];
    keys.forEach((key) => {
      const item = CATEGORY[key];
      categoryIds.push(item.id);
    });

    const resultParams: string[] = [];
    categoryParms.forEach((categoryId)=>{
      if(categoryIds.includes(categoryId)) resultParams.push(categoryId);
    });
    
    return resultParams.filter(data=>data!=='comic');
}