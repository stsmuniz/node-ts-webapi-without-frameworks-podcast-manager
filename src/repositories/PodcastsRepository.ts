import fs from 'fs';
import path from 'path';
import { PodcastModel } from '../models/PodcastModel';


const pathData = path.join(__dirname, '../repositories/podcasts.json');

export const repoPodcast = async (podcastName?: string): Promise<PodcastModel[]> => {
    const encoding = "utf-8";
    const data = fs.readFileSync(pathData, encoding);
    let jsonFile = JSON.parse(data);

    if (podcastName) {
        jsonFile = jsonFile.filter((podcast: PodcastModel) => podcast.podcastName === podcastName);
    }



    return jsonFile;
}