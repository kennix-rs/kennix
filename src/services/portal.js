import { ApiClientPortalService } from './apiClientPortalService';
import { DATA_MODE, LocalClientPortalService } from './clientPortalService';

/** The Client Portal service for this build: the backend in API mode, otherwise the preview. */
export const clientPortalService = DATA_MODE === 'api' ? new ApiClientPortalService() : new LocalClientPortalService();
