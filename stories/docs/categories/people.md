# People

PearDrive is peer-to-peer, so the thing that identifies someone is a key rather than a username on a server. The People category is about making that key feel human without pretending it is a social profile.

The pieces here are small on purpose. An avatar (`Avatar`) turns a seed into a stable, recognisable mark, so the same person looks the same everywhere without an app having to store a picture. A peer key is long and unfriendly, so it is shown in a compact form (`PeerChip`) with both ends visible and the full value available when it matters.

`ProfileCard` is the full view: a person or a bot with their picture, name, key and the actions that make sense for them. It is the place for the details that would crowd a row, not a second identity model.

The important rule is that identity is not status. A person can be online, offline, transferring or waiting, but those are states of a connection and belong with the feedback pieces. An avatar or a peer chip should not quietly grow a status dot and start telling a second story — a row of people who are around is `PresenceRow`, which puts the dot beside the face; a host's crown is a role (`HostMark`, `HostBadge`), not a connection.

Seeds should be deterministic. If two screens show the same peer, they should not pick two different gradient colours because the list was sorted differently. Initials are a fallback for an empty name, not a requirement; an unnamed peer should still produce something stable.

Keys should be truncated in a way that keeps them recognisable. Cutting only the end makes two long keys look identical, so the middle is the part to lose. The full key can live in a tooltip or a detail row, where it is available without making every list row enormous.

Sizes are deliberate too. Pick one of the sizes the piece offers rather than scaling an avatar with a transform, because a blurry face is worse than a smaller clear one. If the person needs a profile (`ProfileCard`), a presence indicator (`PresenceRow`) or a list of peers (`PeerChip`), those are separate pieces and probably a separate conversation.
