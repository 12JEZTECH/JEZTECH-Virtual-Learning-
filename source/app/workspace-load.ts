/** Data families needed by the selected screen. Omitted section preserves older clients. */
export function workspaceLoad(section:string|null){
 const all=section===null;
 const has=(list:string[])=>all||list.includes(section!);
 return {
  exams:has(['exams','student','monitor','reports']),
  users:has(['users']),
  engagement:has(['overview','subjects','learners','admissions','progress','questions','daily','subscriptions','videos','inbox','virtual']),
  features:has(['hub','teaching','curriculum','virtual','apparatus','lessons','labs','grading','payments','questions','videos','overview']),
  accounts:has(['teachers']),virtual:has(['virtual']),assignments:has(['assignments']),chat:has(['chat']),alerts:has(['access'])
 };
}
export const emptyWorkspace={accessAlerts:[],topicLibrary:[],lessons:[],payments:[],paymentSettings:null,labs:[],labEntries:[],roster:[],paymentMode:'manual_verification',stkReady:false,admissions:[],learnerQuestions:[],subscriptions:[],subscriptionSettings:null,videoCredit:null,learningVideos:[],notices:[],dailyReports:[],assessmentCycles:[],subscriptionActive:false,teacherAccounts:[],teacherApplications:[],virtualRuns:[],assignments:[],assignmentEntries:[],assignmentRankings:[],assignmentAnalyses:[],chatRooms:[],chatMessages:[],sharedTopicNotes:[],chatNotice:''};
