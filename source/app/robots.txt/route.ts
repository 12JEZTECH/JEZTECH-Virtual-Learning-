import {ROBOTS_TEXT} from '../seo';
export function GET(){return new Response(ROBOTS_TEXT,{headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'public, max-age=3600'}});}
