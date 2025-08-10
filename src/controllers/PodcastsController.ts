import {IncomingMessage, ServerResponse} from 'http'
import {serviceListEpisodes} from '../services/ListEpisodesService'
import { serviceFilterEpisodes } from '../services/FilterEpisodesService';
import { ContentType } from '../utils/contentType';
import { PodcastTransferModel } from '../models/PodcastTransferModel';

export const getListEpisodes = async (req: IncomingMessage, res: ServerResponse) => {
    const content = await serviceListEpisodes();
    res.writeHead(content.statusCode, {'Content-Type': ContentType.JSON});
    res.write(JSON.stringify(content.body));
    res.end();
}

export const getFilterEpisodes = async (req: IncomingMessage, res: ServerResponse) => {
    const content: PodcastTransferModel = await serviceFilterEpisodes(req.url);

    res.writeHead(content.statusCode, {'Content-Type': ContentType.JSON});
    res.write(JSON.stringify(content.body));
    res.end();
}