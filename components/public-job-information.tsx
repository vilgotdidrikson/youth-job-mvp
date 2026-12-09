import type {PublicJobInformationData} from "@/lib/job-requirements-information";
export type {PublicJobInformationData} from "@/lib/job-requirements-information";

/** Only public listing fields are rendered, including during a rolling deploy. */
export function PublicJobInformation({ job }: { job: PublicJobInformationData }) {
  return <>
    <h2>{job.title}</h2>
    {job.description && <p style={{ whiteSpace: "pre-wrap" }}>{job.description}</p>}
    {job.requirements && <><h3>Krav i annonsen</h3><p style={{ whiteSpace: "pre-wrap" }}>{job.requirements}</p></>}
  </>;
}
