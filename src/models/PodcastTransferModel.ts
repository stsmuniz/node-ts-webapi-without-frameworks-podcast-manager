import { StatusCode } from "../utils/statusCode";
import { PodcastModel } from "./PodcastModel";

export interface PodcastTransferModel {
  statusCode: StatusCode,
  body: PodcastModel[];
}