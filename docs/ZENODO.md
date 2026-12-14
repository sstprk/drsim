# Archiving DRSim and citing a release

The software license is the plain-text [LICENSE.txt](../LICENSE.txt), under MIT.
The filename changed from LICENSE; the license text and original copyright
notice are unchanged. External models, libraries and book texts retain their
own terms, as explained in [data and licensing](DATA.md).

## Software metadata

[CITATION.cff](../CITATION.cff) specifies the release title, MIT license, version
and confirmed author order: Salih Toprak, Müge Erel-Özçevik, Ferdi Tekçe,
Tevfik Kadıoğlu and Sultan Aldırmaz Çolak. No unverified ORCID, affiliation,
funding award or paper DOI is inserted.

## Zenodo GitHub integration

1. Sign in to Zenodo with the GitHub account that can administer `sstprk/drsim`.
2. Enable the repository in Zenodo's GitHub settings before publishing a release.
3. Publish the prepared GitHub release and wait for the archive to complete.
4. Verify the assigned DOI, archived version and author list in the Zenodo record.
5. Add the actual version DOI to CITATION.cff and a DOI badge to README.

Zenodo reads CITATION.cff for release metadata. A .zenodo.json file is not
required here; if both files exist Zenodo gives .zenodo.json precedence.
A reserved DOI is not proof that a record has been published. Do not insert
a guessed or pending DOI into citation metadata.

For a paper, cite the DOI of the exact software version and its release commit.
A concept DOI refers to the version family and is distinct from the version DOI.
The archived software snapshot and the separately downloaded research data
archive should not be described as the same file or the same dataset DOI.

Official guidance:
- [Archive a release](https://help.zenodo.org/docs/vcs/archive-software/vcs-upload/)
- [Describe software](https://help.zenodo.org/docs/vcs/describe-software/)
- [Reserved and published DOIs](https://help.zenodo.org/docs/deposit/describe-records/reserve-doi/)
