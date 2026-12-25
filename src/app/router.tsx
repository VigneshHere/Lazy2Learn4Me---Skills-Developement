import { createHashRouter } from 'react-router-dom';
import { PageShell } from '../components/layout/PageShell';
import { ClassOverviewPage } from '../features/class-session/ClassOverviewPage';
import { HomePage } from '../features/home/HomePage';
import { ParentCornerPage } from '../features/parents/ParentCornerPage';
import { ProgressPage } from '../features/progress/ProgressPage';
import { SkillTrainingPage } from '../features/skill-training/SkillTrainingPage';
import { NotFoundPage } from './NotFoundPage';
export const router = createHashRouter([{ path:'/', element:<PageShell />, children:[
  { index:true, element:<HomePage /> },
  { path:'skill-training', element:<SkillTrainingPage /> },
  { path:'skill-training/:classSlug', element:<ClassOverviewPage /> },
  { path:'progress', element:<ProgressPage /> },
  { path:'parents', element:<ParentCornerPage /> },
  { path:'*', element:<NotFoundPage /> },
]}]);