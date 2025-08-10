import { repoPodcast } from "../repositories/PodcastsRepository";
import { PodcastTransferModel } from "../models/PodcastTransferModel";
import { StatusCode } from "../utils/statusCode";

export const serviceFilterEpisodes = async (podcastName: string | undefined): Promise<PodcastTransferModel> => {
    const queryString = podcastName?.split('?p=')[1] || '';
    const data = await repoPodcast(queryString);

    const responseFormat: PodcastTransferModel = {
        body: data,
        statusCode: data.length === 0 ? StatusCode.NO_CONTENT : StatusCode.OK
    }

    return responseFormat;
}