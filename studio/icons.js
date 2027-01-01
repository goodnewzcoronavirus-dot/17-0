// Stroke icons share a 24-unit grid.
const paths={
 cube:'M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
 compare:'M4 4h16v16H4zM12 2v20M8 9v6M16 9v6',
 field:'M2 5h20v14H2zM6 5v14M18 5v14M12 5v14M9 8v2m0 4v2M15 8v2m0 4v2',
 up:'M12 16V3m-5 5 5-5 5 5M4 14v6h16v-6',
 down:'M12 3v13m-5-5 5 5 5-5M4 15v5h16v-5',
 copy:'M9 8h11v13H9zM5 16H3V3h12v2',
 reset:'M3 11a9 9 0 1 1 2 7M3 5v6h6',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
 focus:'M3 9V4h5m8 0h5v5m0 6v5h-5M8 20H3v-5M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 plus:'M12 5v14M5 12h14',minus:'M5 12h14',
 expand:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5M4 4l5 5m6 6 5 5m0-16-5 5M9 15l-5 5',
 orbit:'M16 16c4-.7 6-2.3 6-4s-2-3-5-4M8 8c-4 .8-6 2.1-6 4s4 4 10 4m-3-3 3 3-3 3M7 12c0-4 2-8 5-8s5 4 5 8m-1 6c-1 2-2 3-4 3',
 helmet:'M3 15Q0 4 11 3q9 0 10 9h-8l1 5-6 2-5-4ZM14 16l7 1-1 4-8-3M19 12l-1 8M8 13a1 1 0 1 0 .01 0',
 shirt:'M8 3 2 6v6l4-1v10h12V11l4 1V6l-6-3c-1 4-7 4-8 0Z',
 body:'M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M4 9l8 2 8-2M8 22l3-7v-4m5 11-3-7v-4',
 face:'M12 2c6 0 8 4 7 10l-1 5-4 4h-4l-4-4-1-5C4 6 6 2 12 2ZM8 10h1m6 0h1m-5 6h2M5 8q5 0 8-3l6 3',
 pause:'M8 5v14M16 5v14',play:'M7 4v16l13-8Z',
 stats:'M4 19v-6M10 19V5m6 14V9m5 10v-8',
 arrow:'M5 12h14M13 6l6 6-6 6',
 shuffle:'M3 6h3c5 0 6 12 11 12h4l-3-3m3 3-3 3M3 18h3c2 0 3-2 4-4m4-5c1-2 2-3 4-3h3l-3-3m3 3-3 3'
}
export const icon=k=>'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(k==='pause'?3:1.7)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
