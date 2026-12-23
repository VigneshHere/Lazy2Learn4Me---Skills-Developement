import { createBrowserRouter } from 'react-router-dom';
import { PageShell } from '../components/layout/PageShell';
import { ClassOverviewPage } from '../features/class-session/ClassOverviewPage';
import { HomePage } from '../features/home/HomePage';
import { SkillTrainingPage } from '../features/skill-training/SkillTrainingPage';
import { NotFoundPage } from './NotFoundPage';

/**
 * Centralized route table.
 * Future classes resolve automatically via `/skill-training/:classSlug`
 * once added to `src/data/classes.ts`.
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <PageShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'skill-training', element: <SkillTrainingPage /> },
      { path: 'skill-training/:classSlug', element: <ClassOverviewPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
