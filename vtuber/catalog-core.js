(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.StellarCatalog=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
 const labels={all:'すべて',male:'男性',female:'女性',neutral:'中性的',other:'その他'};
 const genres={all:'すべてのジャンル',japanese:'和風',fantasy:'ファンタジー',casual:'現代・カジュアル',formal:'フォーマル',stage:'アイドル・ステージ',gothic:'ゴシック',maid:'メイド',uniform:'制服',cyber:'サイバー',animal:'動物・マスコット',uncategorized:'未分類'};
 const normalize=value=>String(value||'').normalize('NFKC').toLocaleLowerCase('ja').trim();
 function select(works,gender='all',query='',genre='all'){
  if(!Object.hasOwn(labels,gender))gender='all';if(!Object.hasOwn(genres,genre))genre='all';
  const terms=normalize(query).split(/\s+/).filter(Boolean);
  return works.filter(work=>{
   // Keep unclassified human designs out of the mascot filter.
   const category=work.genres?.includes('animal')?'other':work.gender==='other'?null:work.gender;
   const text=normalize([work.title,work.short_title,work.character_name,work.features,...(work.tags||[]),...(work.genres||[]).map(g=>genres[g])].join(' '));
   return (gender==='all'||category===gender)&&(genre==='all'||(work.genres||['uncategorized']).includes(genre))&&terms.every(term=>text.includes(term));
  });
 }
 function paginate(works,requestedPage,pageSize){
  if(!Number.isInteger(pageSize)||pageSize<1)throw new Error('Invalid page size');
  const pages=Math.max(1,Math.ceil(works.length/pageSize)),page=Math.min(pages,Math.max(1,Math.floor(Number(requestedPage)||1))),start=(page-1)*pageSize;
  return{items:works.slice(start,start+pageSize),page,pages,total:works.length,start};
 }
 return{labels,genres,normalize,select,paginate};
});
