import { PodcastTransferModel } from "../models/PodcastTransferModel";
import { PodcastModel } from "../models/PodcastModel";
import { repoPodcast } from "../repositories/PodcastsRepository";
import { StatusCode } from "../utils/statusCode";

export const serviceListEpisodes = async (): Promise<PodcastTransferModel> => {
    const data: Array<PodcastModel> = await repoPodcast();

    const responseFormat: PodcastTransferModel = {
        body: data,
        statusCode: data.length === 0 ? StatusCode.NO_CONTENT : StatusCode.OK
    }


    return responseFormat;
}