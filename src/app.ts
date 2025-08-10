import * as http from 'http';

import {getFilterEpisodes, getListEpisodes} from './controllers/PodcastsController';
import { Routes } from './routes/routes';
import { HttpMethods } from './utils/httpMethods';

export const app = async (request: http.IncomingMessage, response: http.ServerResponse) => {
    const baseUrl = request.url?.split('?')[0] || '';

    if (request.method === HttpMethods.GET && baseUrl === Routes.LIST) {
        await getListEpisodes(request, response);
    }
    if (request.method === HttpMethods.GET && baseUrl === Routes.EPISODES) {
        await getFilterEpisodes(request, response);
    }
}