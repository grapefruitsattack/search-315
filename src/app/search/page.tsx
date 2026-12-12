
import React from "react"
import { Suspense } from "react";
import { headers } from "next/headers";
import { auth, createSupabaseClient, createSupabaseClientWithLogin } from "@/auth";
import CommonPage from "@/features/common/components/common/CommonPage";
import SearchMusicPage from "@/features/app/search/SearchMusicPage";
import {CheckSingingInfoParm} from "@/features/common/utils/CheckSearchParm";



const Page = async ({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ q?:string; f?:string; v?:number; htv?:string; pp?:number; andor?:string; read?:string; order?:string; page?:string; }>;
}) => {
  // パラメータ取得
  const {q} = await searchParams || '';
  const {f} = await searchParams || '';
  const {andor} = await searchParams || '';
  const {order} = await searchParams || '';
  const {page} = await searchParams || '';
  // パラメータ編集
  const infoIdArray: string[] = q===undefined?[]:CheckSingingInfoParm((q).split(' ').filter(s => s !== ''),true);
  const filterArray: string[] = f===undefined?[]:f.split(' ').filter(s => s !== '');
  const pageNum: number = Number(page)||1;

    return (
    <Suspense>
    <CommonPage>
      <title>{ 'ストーリー検索結果 | サーチサイコー'}</title>
      <Suspense fallback={<>{'story loading'}</>}>
      <section className="justify-start pl-0 pr-0 tablet:pr-4  pc:pl-2 pc:pr-8 bg-white lg:mx-auto font-mono h-full">

      {/* @ts-ignore Server Component */}
      <SearchMusicPage 
        searchParam={{infoIdArray:infoIdArray,filterArray:filterArray,andor:andor||'or',order:order||'',page:pageNum}
      }/>
      </section>
    </Suspense>
    </CommonPage>
    </Suspense>
  );
}

export default Page;