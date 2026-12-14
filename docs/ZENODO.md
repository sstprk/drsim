# Archiving DRSim and citing a release

The software license is the plain-text [LICENSE.txt](../LICENSE.txt), under MIT.
The filename changed from LICENSE; the license text and original copyright
notice are unchanged. External models, libraries and book texts retain their
own terms, as explained in [data and licensing](DATA.md).

## Published archive

- Version: **v0.3.0**, published 14 December 2026.
- Version DOI: [10.5281/zenodo.25183267](https://doi.org/10.5281/zenodo.25183267). Use this for the paper's code availability statement.
- Concept DOI: [10.5281/zenodo.25183266](https://doi.org/10.5281/zenodo.25183266). This identifies the version family.
- Record: [Zenodo record 25183267](https://zenodo.org/records/25183267).
- Release commit: `34a0f4b68040889137d3b84fc48b2be455e8cf64`.
- Archive: `sstprk/drsim-v0.3.0.zip` (4,292,560 bytes).
- SHA-256: `ad5f68e9a725b56aef7ca5b35727ccd4c27a2d46977cc158f774d4b3317fb15e`.

The published archive's checksum was verified and all 216
file contents were compared with the Git tag. The five creators, version and MIT
license were verified in the public record. DOI links were added to the moving
main branch after archival; the archived release tag was not rewritten.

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
