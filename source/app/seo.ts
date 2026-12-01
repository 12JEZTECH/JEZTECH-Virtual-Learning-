import type {Metadata} from 'next';

// Fixed public origin: never build canonical URLs from untrusted request headers.
export const SITE_ORIGIN='https://jeztech-learning.jezreelch.chatgpt.site';
export const JOIN_URL=SITE_ORIGIN+'/join';
export const PUBLIC_PAGES=[
 {path:'/join',title:'JEZTECH Learning | Online classes and revision in Kenya',description:'Join JEZTECH Learning for teacher-led online classes, shared notes, revision and practical learning. Choose your class and subjects, then register online.'},
 {path:'/login',title:'Open your classroom | JEZTECH Learning',description:'Sign in or register for JEZTECH Learning. Find student and teacher portals, school registration and help opening your online classroom.'},
] as const;
export function publicMetadata(path:string,title:string,description:string):Metadata{
 const url=SITE_ORIGIN+path;
 return {title,description,alternates:{canonical:url},robots:{index:true,follow:true},
  openGraph:{type:'website',locale:'en_KE',siteName:'JEZTECH Learning',url,title,description,images:[{url:SITE_ORIGIN+'/share/jeztech-learning.png',width:1200,height:630,alt:'JEZTECH Learning — online classes, revision and practical learning'}]},
  twitter:{card:'summary_large_image',title,description,images:[SITE_ORIGIN+'/share/jeztech-learning.png']}};
}
export function sitemapXml(){return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+PUBLIC_PAGES.map(p=>'<url><loc>'+SITE_ORIGIN+p.path+'</loc></url>').join('')+'</urlset>\n';}
export const ROBOTS_TEXT='User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /signin-with-chatgpt\nDisallow: /signout-with-chatgpt\nDisallow: /callback\nSitemap: '+SITE_ORIGIN+'/sitemap.xml\n';
export const ADVERT_TEXT='Learn with JEZTECH Learning: teacher-led online classes, shared notes, revision and practical learning. Choose your class and subjects, then register. Admission approval and learning access conditions apply. '+JOIN_URL;
export const BACKLINK_HTML='<a href="'+JOIN_URL+'">JEZTECH Learning — online classes and revision in Kenya</a>';
