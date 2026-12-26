# Published chain heads

Each case's verifier compares the chain head against the value recorded here
(`--expect-head`). A head hash published **before** an export is the defence against
a rewritten, re-signed chain: Invari can't change what you already saw.

Git history timestamps every line in this file. Never edit a published row -- add a new one.

| Case | Asset | Head version | Head entryHash | Refusal time (UTC) | Head published |
|------|-------|--------------|----------------|--------------------|----------------|
| M1 | `6acbe57e799dbf0fcf8def65` | v1 | `67d764054abf00d4533b755c66c4f1bea5f2a4020c409fbe37e8e118ffdc78dc` | 2026-10-11 19:39:46 | After the refusal, with the evidence (2026-10-11) |
| M2 | `6abd4a31215382c134b8c544` | v11 (proposal claimed v10) | `3e2782129b5207b68de39dcea1c46a2f17458e694e21054ae20d3d9888cc2dbc` | 2026-10-17 21:54:47 | After the refusal, with the evidence (2026-10-21) |
| M3 | `6abef588901bd31bbfe862d3` | v1 | `e1efd785431566b6b8e6c6a233288bca8e89c60dbe865fe94e7ea90edd555fdb` | 2026-10-02 00:06:32 | After the refusal, with the evidence (2026-10-21) |
| M6 | `6abd4a31215382c134b8c544` | v11 | `3e2782129b5207b68de39dcea1c46a2f17458e694e21054ae20d3d9888cc2dbc` | 2026-10-17 21:53:59 | After the refusal, with the evidence (2026-10-21) |
| V1 | `6ade48cfb5d791882f225948` | v6 (entry format 5) | `dbbf54a2c49913739f4ca4239038703c215c217ca6c3adf87aca11c2db0ceef1` | -- (accepted act, 2026-11-06 00:35:16) | After the export, with the evidence (2026-11-06) |
| V1 | `entity::6ade4321b5d791882f224f7c` | v9 (entry format 5) | `24222ef204ffa81bad5230401027e5205a63206497e211407257e1cd5ea6faac` | -- (the export's own record, 2026-11-07 02:52:09) | After the export, with the evidence (2026-11-06) |
| A2 | `entity::6af141abfd9c9a28ce26d730` | v5 (the export's own record) | `a1b9ea41dc92990061eceb433198204633787db73e66aa7b2cda0203e5117411` | -- (accepted act; onboarding 2026-11-09 03:44:43) | After the export, with the evidence (2026-11-09) |
| A3 | `entity::6af13ae1061a867dcfe13324` | v5 (the export's own record) | `a34c3489b5bbb859c5691fe07d620d9461bf55cd88e9af82ae566210417f6378` | -- (accepted act; onboarding 2026-11-09 03:15:45) | After the export, with the evidence (2026-11-09) |
| V2 | `entity::6afa1a9d2e98d85fe889ddf3` | v8 (entry format 7, the export's own record) | `aa9535794803455f100b3f8afc3a2306e0af113c1c7fa4c87653dbf53e262158` | -- (accepted act; onboarding 2026-11-15) | After the export, with the evidence (2026-11-15) |
| V6 | `6b173ec179eb744f1e189348` | v4 (entry format 9) | `00dcf9ca43714632ef71e5fb6bd0aedb1244314cb02db9fef639d095dac354b0` | -- (accepted act, 2026-12-07 23:21:39) | After the export, with the evidence (2026-12-07) |
| V7 | `6b19f3efc9e5bbf95b2f4ba2` | v1 (entry format 9) | `5d96c1945903c854da383ed476f18441b9ed1c295dee452513ade643040aef7b` | -- (accepted act, 2026-12-10 00:35:59) | After the export, with the evidence (2026-12-09) |
| V8 | `6afb76f3f3a5f5958e4bd55d` | v7 (entry format 9; v1-v5 on the manufacturer's book) | `5b7ca351a67056773884910cd4291186a61591a148432cb6bdb349a14a65cdb3` | -- (accepted act, 2026-12-11 18:10:46) | After the export, with the evidence (2026-12-14) |
| V8 | `entity::6af9fe48f4d8955c393405be` | v40 (the export's own record) | `da7df4a2b5ed240c7e9ef796c0bd913252555aca5a9ae0de8244b51f2bc998ec` | -- (the export's own record, 2026-12-14 20:34:03) | After the export, with the evidence (2026-12-14) |
| V9 | `6b1714f806c29b11778a7dbc` | v2 (Obsidian's record of order c6455c97; entry format 9) | `fadc20eea81ee531d782ea42fcbad9afdfe2934540d3f3eec53e8e767a16c165` | -- (executed, 2026-12-13 20:35:10) | After the export, with the evidence (2026-12-14) |
| V9 | `entity::6b14adf2f449111f75256f4c` | v9 (the export's own record) | `c0d6d6b405d990037372ed18c88bcfd6c210eb992abf6b87647a191cd8cff528` | -- (the export's own record, 2026-12-14 22:07:40) | After the export, with the evidence (2026-12-14) |
| V10 | `6b217b9a6f9064619ca00d18` | v4 (Echelon's record of order ed2b052b; entry format 9) | `50961a6d48bcbae0dd29ea2fee84c5106d1a50938cb470ae65e44e812a2e0dc3` | -- (notified, drafted by AI-728A84EC, 2026-12-15 17:50:32) | After the export, with the evidence (2026-12-15) |
| V10 | `entity::6b14a53450d5ecf26066a8a9` | v11 (the export's own record) | `b71588370de0633e99a3d8d4f0f9019947d9d2b4d86ba7685cd6b8d64efa4d65` | -- (the export's own record, 2026-12-15) | After the export, with the evidence (2026-12-15) |
| V11 | `6b21a6fc47af19f399836775` | v1 (the request's own record; entry format 9) | `6583c965b3e88d76f4b01318a12aa6eea3569205a48ff7a886538b1e3a178e24` | -- (requested, drafted by AI-728A84EC, 2026-12-15 20:47:03) | After the export, with the evidence (2026-12-17) |
| V11 | `6afb76f4f3a5f5958e4bd59e` | v7 (entry format 9; v1-v5 on the manufacturer's book, V12) | `5e3459050c1dc17b777dee234e9c00e68a43c102f0ad2ce60cb7bf99c6b09daa` | -- (acquired, 2026-12-15 20:48:53) | After the export, with the evidence (2026-12-17) |
| V11 | `entity::6af9fe48f4d8955c393405be` | v43 (the export's own record) | `d306d62e5d13641081da8b4ab84bc19b1c35d959fe0fbcad3f4df5b0ba9ce19c` | -- (the export's own record, 2026-12-17 18:52:55) | After the export, with the evidence (2026-12-17) |
| V12 | `6afb76f4f3a5f5958e4bd59e` | v5 (entry format 9) | `df4b49751f8445dac33611fb9280346825ccb0782aadb94781fcdc8891e83079` | -- (delivered, 2026-12-15 20:48:53) | After the export, with the evidence (2026-12-17) |
| V12 | `entity::6af9fe46063dd3221f074eb3` | v22 (the export's own record) | `a486e290be7bbd3ae03cc5929d882897ba522a3d59c2359f7a4b0f785c5cb7e6` | -- (the export's own record, 2026-12-17 18:53:16) | After the export, with the evidence (2026-12-17) |

M1-M6 are refusals from before this file existed, so their heads were published
after the fact. From the next new refusal on, the head hash is added here at the
time of the refusal -- before any export.

Case numbers M4 and M5 are reserved: M4 waits on a fix to entity-chain export, and M5
(a refused first entry) has no chain to export.

## Platform chain

Invari's own chain (development, invari_v5): its genesis -- the declaration of the admission
rules, the signing key and the first governor -- and each version of the platform's own
package (package #0) admitted on it. A later export of the platform chain must contain
these entries unchanged. Published 2026-11-16; rows are only ever added.

| Chain | Version | Entry | entryHash | Committed (UTC) |
|-------|---------|-------|-----------|-----------------|
| `entity::6af9fe44012241e79c3718bf` | v1 | Platform genesis (Entity_Onboarded) | `c27818dee5fdb6707655851949b0f10dcfc7dc68c8c6a62bdecb25cd5394c553` | 2026-11-15 18:47:32 |
| `entity::6af9fe44012241e79c3718bf` | v2 | package #0 1.0.0 admitted (platformHash `eb651845dde7...`) | `274e56e973c33396339f980d71c9d7ee89c25ffb982c8cd48c390a3701d0e123` | 2026-11-15 18:47:33 |
| `entity::6af9fe44012241e79c3718bf` | v3 | package #0 1.1.0 admitted (platformHash `0a6a2031fb7b...`) | `0dd058a965862952e9d47a09661a1b68c88d7b7f7ebb0eefb97c2b419cea4858` | 2026-11-15 19:40:57 |
| `entity::6af9fe44012241e79c3718bf` | v4 | package #0 1.2.0 admitted (platformHash `ca718be23bd2...`) | `41b51f214334679541861e410d51cb9808989d8e1f911b89f012bb5fc14269ab` | 2026-11-15 20:05:23 |
| `entity::6af9fe44012241e79c3718bf` | v5 | package #0 1.3.0 admitted (platformHash `9b805e98c5f9...`) | `2d86b20a2d0d45bf6e719145ae4d19a17688d391abe3dfaeab3cc5a04fb21995` | 2026-11-16 21:11:39 |
| `entity::6af9fe44012241e79c3718bf` | v6 | package #0 1.4.0 admitted (platformHash `a991cabd5c4e...`) | `9b5b86a8080088f4c0ff447fa154816c66588162468a7f55ccf735a13c5e5df9` | 2026-11-16 21:52:21 |
| `entity::6af9fe44012241e79c3718bf` | v7 | package #0 1.5.0 admitted (platformHash `29e4f5279684...`) | `514d3910518ce17b4de5eba2a60d187512b20376bc192a1e4dd3001a92460c79` | 2026-11-16 22:43:15 |
| `entity::6af9fe44012241e79c3718bf` | v8 | package #0 1.6.0 admitted (platformHash `abce4f67b80b...`) | `e3e2416a5e43349d05526b1f73abea67d0710474b6f9c196b8ee6c88ef69075c` | 2026-11-17 02:50:38 |
| `entity::6af9fe44012241e79c3718bf` | v9 | package #0 1.7.0 admitted (platformHash `90ec02d0529b...`) | `18d89e681cbc29f849ad1d08dd8bffe5672bd019ba575ed7eae1839b679a02e6` | 2026-11-17 21:18:53 |
| `entity::6af9fe44012241e79c3718bf` | v10 | package #0 1.8.0 admitted (platformHash `9ff78f14df24...`) | `5828258b178512162c74a9dde66d76a057ae089ce63ff277d4bba8082df222bc` | 2026-11-17 21:45:14 |
| `entity::6af9fe44012241e79c3718bf` | v11 | package #0 1.9.0 admitted (platformHash `9c76ef71aaa7...`) | `1cb2ea64bce2cd68bbf48e88d62c04af7376bbfc6bc677a4cf01c305271464e4` | 2026-11-17 22:00:33 |
| `entity::6af9fe44012241e79c3718bf` | v12 | package #0 1.10.0 admitted (platformHash `72068657c0a1...`) | `1b6f1ecb6ee4c2bf5f23c3410bd1759f02fd0b2ecfe08b218bd3f17d4d8c1349` | 2026-11-17 22:19:33 |
| `entity::6af9fe44012241e79c3718bf` | v13 | package #0 1.11.0 admitted (platformHash `b47cb3c38f8c...`) | `97e1609e83c2f70d19c50626fd3eec1ca9fe48759e6c1a06586c2f7c1ab86af0` | 2026-11-17 22:57:45 |
| `entity::6af9fe44012241e79c3718bf` | v14 | package #0 1.12.0 admitted (platformHash `256d6966a54c...`) | `a9571050939ff2890d72d74be44207c858c3cb98d6d592abe2131debfca8be8f` | 2026-11-18 22:48:54 |
| `entity::6af9fe44012241e79c3718bf` | v15 | package #0 1.13.0 admitted (platformHash `b21be1d1a16d...`) | `cc72b06ae5bf4c869328373eb67c1a984f475e7130d729016a3bff9adc7279a8` | 2026-11-21 23:03:51 |
| `entity::6af9fe44012241e79c3718bf` | v16 | package #0 1.14.0 admitted (platformHash `dcdc82c02248...`) | `8215fbff5b35dc03dac2f6d9a9076b716a9f887c2ec18f988f12619608799fa0` | 2026-11-21 23:57:46 |
| `entity::6af9fe44012241e79c3718bf` | v17 | package #0 1.15.0 admitted (platformHash `4f4dd3eb9de2...`) | `f20d4198a9f20e6cc83cf8af4c43adbf1ed8544cb52c3af161e239332269f2ef` | 2026-11-22 00:33:58 |
| `entity::6af9fe44012241e79c3718bf` | v18 | package #0 1.16.0 admitted (platformHash `fdc3fa0806e3...`) | `53c11c02c4b78388132ef1e974cf0905e7c3afbc70e5cb124cf5f901d0d1ae3e` | 2026-11-22 01:06:35 |
| `entity::6af9fe44012241e79c3718bf` | v19 | package #0 1.17.0 admitted (platformHash `43b95e085d3e...`) | `9781ab595ac8902f5bda4d6ce7973c8264ed720c9db2963dcbe5d5222f1bd444` | 2026-11-22 01:21:05 |
| `entity::6af9fe44012241e79c3718bf` | v20 | package #0 1.18.0 admitted (platformHash `509a8924d109...`) | `c1daac59e1be7bf04d598d5476d74d2dbf0419513d9f693ae8d626c194050998` | 2026-11-22 03:53:35 |
| `entity::6af9fe44012241e79c3718bf` | v21 | package #0 1.19.0 admitted (platformHash `3500ec4b23f3...`) | `dc1828cd6f9c51b4b28d28a4ffeeb85b2d645beaf54de7af998683a313ee5acb` | 2026-11-22 04:34:02 |
| `entity::6af9fe44012241e79c3718bf` | v22 | package #0 1.20.0 admitted | `4b5b44ad5f46480fe2bc1cd00474c460b5a20ec009c1d8d995440d1dd815fab1` | 2026-11-22 22:31:25 |
| `entity::6af9fe44012241e79c3718bf` | v23 | package #0 1.21.0 admitted (platformHash `52cc7adb...`) | `bc46e5145cdd7cc8a074d23177234d06d1f0188d59c7bd3a03b89239ddb925b3` | 2026-11-23 21:41:52 |
| `entity::6af9fe44012241e79c3718bf` | v24 | package #0 1.22.0 admitted (platformHash `3d416e27dc61...`) | `f1285e7e2376bed3538cd1321bab3d801315d9cd442f50a37db54592d65d7659` | 2026-11-23 22:00:32 |
| `entity::6af9fe44012241e79c3718bf` | v25 | package #0 1.23.0 admitted (platformHash `27f7ff3463bf...`) | `0afda8eeb9175cedd9ada7b275f820fe86184c0e8a00adc979f6f08d7c10a966` | 2026-11-23 22:34:32 |
| `entity::6af9fe44012241e79c3718bf` | v26 | package #0 1.24.0 admitted (platformHash `6a030ec8a998...`) | `400315d226a3c159cdff86b1e8099bae90ca35c76a515b19f26343f038712fec` | 2026-11-24 02:15:21 |
| `entity::6af9fe44012241e79c3718bf` | v27 | package #0 1.25.0 admitted (platformHash `6d2869756b5f...`) | `03810931512182b78ff28385d946298ad3d9b28783d2207230830339a09858d0` | 2026-11-24 21:57:48 |
| `entity::6af9fe44012241e79c3718bf` | v28 | package #0 1.26.0 admitted (platformHash `5c9f2a2adb64...`) | `1f4c382b731d5fdb417f1a4d44b80fbad4e65738b8136bd0c46e501435f78a35` | 2026-11-25 03:25:09 |
| `entity::6af9fe44012241e79c3718bf` | v29 | package #0 1.27.0 admitted (platformHash `eb17d171dcb1...`) | `f7b0849e621553ec8306cf21426a08a9f6f5fade12ee09846af1004851526854` | 2026-11-27 19:26:58 |
| `entity::6af9fe44012241e79c3718bf` | v30 | package #0 1.28.0 admitted (platformHash `b856c99be802...`) | `0ff6dc268c1b9bc7f1c7bc2bba0e6d23b99c6ecbbe98b5e75efe98d135716c79` | 2026-11-27 20:21:21 |
| `entity::6af9fe44012241e79c3718bf` | v31 | package #0 1.29.0 admitted (platformHash `7089628e2fb5...`) | `18fc775dfac8eaacca8d010097d7fa9fa6503128faabecf83d5544f1d7fc987f` | 2026-11-27 22:25:14 |
| `entity::6af9fe44012241e79c3718bf` | v32 | package #0 1.30.0 admitted (platformHash `ba4dbd853102...`) | `ab4452d0d437e5feeb03d71e51e27b10456e5d8cdbc1c6d4094b4397c27daa9a` | 2026-11-27 23:55:17 |
| `entity::6af9fe44012241e79c3718bf` | v33 | package #0 1.31.0 admitted (platformHash `6a84183f3865...`) | `4b2ce29367be678be88e7a9ba72219769b0322775e8d17eb2bf847f5c38cf401` | 2026-11-28 22:07:36 |
| `entity::6af9fe44012241e79c3718bf` | v34 | package #0 1.32.0 admitted (platformHash `30aeaaff27db...`) | `4d963cb7da6daf80fd48a1a1a3e8e4e2b06e6dcbd28c0193eb21d0b3f06913e3` | 2026-11-29 18:33:56 |
| `entity::6af9fe44012241e79c3718bf` | v35 | package #0 1.33.0 admitted (platformHash `f69b9c9567bc...`) | `d0efb269ca5ab4eac0cecce46a6a4d82634ceda8cbec7b8eac0a69056bfc40b8` | 2026-11-29 20:08:41 |
| `entity::6af9fe44012241e79c3718bf` | v36 | package #0 1.34.0 admitted (platformHash `b5fccbc95b42...`) | `0d1bf249c0260f51598979a0554b36b9c68b50317c65bbaa52a7fcf072c1184f` | 2026-11-29 20:49:44 |
| `entity::6af9fe44012241e79c3718bf` | v37 | package #0 1.35.0 admitted (platformHash `db7cb85b6a88...`) | `34224bcda6fc53ca178e392f61251a1a103b9eab7a0d4aafc9a6409eec97ef0f` | 2026-11-30 00:27:23 |
| `entity::6af9fe44012241e79c3718bf` | v38 | package #0 1.36.0 admitted (platformHash `90b0e4e8d336...`) | `329c8d41ac9da38ee7fd3ce4297d3fa7ab3e3cfa3c20cbc7b4f6c1c7edd0801c` | 2026-12-01 20:59:12 |
| `entity::6af9fe44012241e79c3718bf` | v39 | package #0 1.37.0 admitted (platformHash `093437c47db7...`) | `0db6212b134f3a53245d48fb13ab7b2207123cfb107085226eadad984fabd0ff` | 2026-12-01 21:37:18 |
| `entity::6af9fe44012241e79c3718bf` | v40 | package #0 1.38.0 admitted (platformHash `9358cacd00f0...`) | `e9f91b43a5d660ecb2226cdd1556413961af908c89cdb4f137d18d98b7287da9` | 2026-12-01 22:25:52 |
| `entity::6af9fe44012241e79c3718bf` | v41 | package #0 1.39.0 admitted (platformHash `1b3902b3b5b3...`) | `3e3c320c6295c8aa91bb3513c379bf0711cedc808a351c28f0a4d910ad62560c` | 2026-12-01 22:47:59 |
| `entity::6af9fe44012241e79c3718bf` | v42 | package #0 1.40.0 admitted (platformHash `4d7769b32d71...`) | `15b153afa9917aa2eddcce4f52e0a8b74df5303c9d4500cd700d17b63a9e65e6` | 2026-12-01 22:57:11 |
| `entity::6af9fe44012241e79c3718bf` | v43 | package #0 1.41.0 admitted (platformHash `12c1df0f9846...`) | `d289058325be63ddcd09d55e9be1a722ba86bfcd4d0b4e814d59d8b8b297425e` | 2026-12-01 23:18:06 |
| `entity::6af9fe44012241e79c3718bf` | v44 | package #0 1.42.0 admitted (platformHash `3f92b27ea55b...`) | `fad7aaeb7284db2c1436e4ece0b9163bdf8fb02e6c6cd99b06f10db569cc1e71` | 2026-12-02 02:17:54 |
| `entity::6af9fe44012241e79c3718bf` | v45 | package #0 1.43.0 admitted (platformHash `89a59983935a...`) | `7dc6d711750ae5c8897b0fc8349aec7555f2365abd4935a5c3e7b280d605d9d6` | 2026-12-02 03:41:16 |
| `entity::6af9fe44012241e79c3718bf` | v46 | Chain_Export_Completed | `806beda7a4970129e76cd124e66bf4b53fb68155fd6967014195e735538b43ea` | 2026-12-03 20:01:03 |
| `entity::6af9fe44012241e79c3718bf` | v47 | package #0 1.44.0 admitted (platformHash `42f9c5916666...`) | `71430ffd84f7f93d325986009023750f3ce13877d9f1d95001132876494dc1ff` | 2026-12-04 21:09:18 |
| `entity::6af9fe44012241e79c3718bf` | v48 | package #0 1.45.0 admitted (platformHash `9b7dcee20f80...`) | `278ca4858133d0119498eb4fcfde9c9c1fcbd8cdcf93c1d7f0b03412ec690bcc` | 2026-12-04 22:08:50 |
| `entity::6af9fe44012241e79c3718bf` | v49 | package #0 1.46.0 admitted (platformHash `1a216cf4d976...`) | `ee2c6f458b16293c5a5ca65b7414905a6a75943ce6da86ceebee69eba0f45cde` | 2026-12-04 22:58:27 |
| `entity::6af9fe44012241e79c3718bf` | v50 | Package_Affirmed: `fedwire_transfer` 1.1.0, the second domain's Capability package (natureBundleHash `6fe3d1982a2c...`) | `5d06637de8fb9875534a9d7c04fed8a2ac4967e40b70626aad80dea7f702a31b` | 2026-12-04 22:58:55 |
| `entity::6af9fe44012241e79c3718bf` | v51 | Package_Affirmed: `fedwire_transfer` 1.2.0 | `8b6ba50479b7e51e5e111d2fba89d0f8c3ac95761fa3dfd14362b7d85e39bc31` | 2026-12-05 23:13:48 |
| `entity::6af9fe44012241e79c3718bf` | v52 | Package_Affirmed: `b2b_transfer` 2.16.0 | `2ed6fdab30b7736c6a548a6d598538c57edb2df7561480c388a6709372a5a5e8` | 2026-12-05 23:13:52 |
| `entity::6af9fe44012241e79c3718bf` | v53 | Package_Affirmed: `fedwire_transfer` 1.3.0 | `dcc2b3bc3275c46ef5cf363edba97b35d56a845aef3018c97208254b6e680ca4` | 2026-12-06 00:30:40 |
| `entity::6af9fe44012241e79c3718bf` | v54 | Package_Affirmed: `b2b_transfer` 2.17.0 | `3fd0e2ad07ff98717a803c86b7166062505f3f821dd9370104bff16dc722f508` | 2026-12-06 00:30:42 |
| `entity::6af9fe44012241e79c3718bf` | v55 | Package_Affirmed: `fedwire_transfer` 1.4.0 | `9b2b9a96d59d5046bf74038810d6dddd9d604fa86464e3dc8c9b30b5a8ec6e87` | 2026-12-06 00:55:26 |
| `entity::6af9fe44012241e79c3718bf` | v56 | Chain_Export_Completed: the beneficiary bank's record of the first live wire (`6b1714ee06c29b11778a7cba`) -- case V4's published head | `f0d3d44e58a6744b85ea8ba7550d493b8e0dd2571eb92395a3a3c1f1c537f826` | 2026-12-07 20:20:57 |
| `entity::6af9fe44012241e79c3718bf` | v57 | Chain_Export_Completed: the first wire recorded through the screens (`6b173ec179eb744f1e189348`) -- case V6 | `c6c0cd4e31791e6b7afac6682dcdd9c27f32c12accf3e5c42695def35da3036e` | 2026-12-07 23:30:47 |
| `entity::6af9fe44012241e79c3718bf` | v58 | Chain_Export_Completed: a firearm record opened from New record (`6b19f3efc9e5bbf95b2f4ba2`) -- case V7 | `63cadcfc12b08cfbfd0d87607a9a581258ae7fae93928b4465b35798fcd21774` | 2026-12-10 02:20:19 |
| `entity::6af9fe44012241e79c3718bf` | v59 | Package_Affirmed: `b2b_transfer` 2.18.0 | `4d6565d8d364ff156abb4c65c97834140c91f6da1168b55ece5be55ec9c62b38` | 2026-12-10 21:49:05 |
| `entity::6af9fe44012241e79c3718bf` | v60 | Package_Affirmed: `b2b_transfer` 2.19.0 | `a50d071ca3aceb75627a9b863d9210e72704fd9db59b9d4b564638d618ada1c4` | 2026-12-10 21:49:08 |
| `entity::6af9fe44012241e79c3718bf` | v61 | Package_Affirmed: `b2b_transfer` 2.20.0 | `db1bb6d2fde5621044fc3df597def161e1eb61c77b3be75f96464c2ef91ad916` | 2026-12-10 21:49:10 |
| `entity::6af9fe44012241e79c3718bf` | v62 | Package_Affirmed: `b2b_transfer` 2.21.0 | `30a6117dd71fc2496693c4a25616458485e9b41b09a5580f238c40d65a5f79bf` | 2026-12-10 21:49:11 |
| `entity::6af9fe44012241e79c3718bf` | v63 | Package_Affirmed: `b2b_transfer` 2.22.0 | `845ab9b08366490db21c73c90ce654efe18e9d90cf10d754e8a62e04301b0c8a` | 2026-12-10 21:49:12 |
| `entity::6af9fe44012241e79c3718bf` | v64 | package #0 1.47.0 admitted (platformHash `651f1461...`) -- admission rule A11: a business moves only onto an affirmed version | `b298021c1177448f56b52b32d371c248875ed4a8116f8d38618b86be7216781b` | 2026-12-10 21:59:53 |
| `entity::6af9fe44012241e79c3718bf` | v65 | package #0 1.48.0 admitted (platformHash `95ea75c7...`) -- the platform's acts on a business granted by the package (HG-34) | `d7fe64f8e8aa3aede14f367dc0e3f1e30d19ee6fb5aec3de9ec30f9d9aa80207` | 2026-12-11 00:01:16 |
| `entity::6af9fe44012241e79c3718bf` | v66 | package #0 1.49.0 admitted (platformHash `c951438a2b9e...`) -- the services acts retired (HG-37) | `39c7f4971a96bd6fd06d59bdf3d859e6c555c934e85f4ef8fc85d4069ee915b9` | 2026-12-11 17:21:23 |
| `entity::6af9fe44012241e79c3718bf` | v67 | package #0 1.50.0 admitted | `2838dac7d8d52d6e107bc58fdb29854885a19193d7a0b9812c8cabbc6d2f81df` | 2026-12-11 18:03:03 |
| `entity::6af9fe44012241e79c3718bf` | v68 | package #0 1.51.0 admitted | `149986acdc41a60d9c19ec27305081020d1f4e1426569b56d1e8cd7639690773` | 2026-12-11 18:36:14 |
| `entity::6af9fe44012241e79c3718bf` | v69 | package #0 1.52.0 admitted | `bfb110a6d55e042e114b8d2e21da660a7a3b077a5b81f1aacb1c6f2bcbaf2de5` | 2026-12-11 18:57:44 |
| `entity::6af9fe44012241e79c3718bf` | v70 | package #0 1.53.0 admitted | `022136f9d96e43b5f119209096b727cfa8a45ce7c06272abedf0d16a5a793b5d` | 2026-12-11 20:01:43 |
| `entity::6af9fe44012241e79c3718bf` | v71 | package #0 1.54.0 admitted (platformHash `ddb4b347...`) -- frame ABI 4: three segments, sealed | `92c700f81ad3edf7cc1c62d6cdf8434569eb846a375b7e233730feea75981a85` | 2026-12-13 18:39:23 |
| `entity::6af9fe44012241e79c3718bf` | v72 | package #0 1.55.0 admitted -- a business's lifecycle read from its own chain; this version also added rows to the platform state table by mistake | `78f82e55d4afa3c73df07af5b96ad49093b9ca4fe9bb0133775ed561d39458c5` | 2026-12-13 19:18:23 |
| `entity::6af9fe44012241e79c3718bf` | v73 | package #0 1.56.0 admitted (platformHash `6bdb8ca4...`) -- the platform state table restored | `530c5c8098eda5b9e993eb5dbfb6df4fa27fd8fc04fae0d9b2ad162912a903f2` | 2026-12-13 19:24:54 |
| `entity::6af9fe44012241e79c3718bf` | v74 | package #0 1.57.0 admitted (platformHash `bbedea61...`) -- an AI actor: its identity, registered by the root holder, with no standing | `00cabff5f3241a4f2437b2b37a528074e6f8065c7b8a91d53c7c8121384d6425` | 2026-12-13 20:16:34 |
| `entity::6af9fe44012241e79c3718bf` | v75 | AI_Actor_Registered: CLEO, `AI-728A84EC`, standing none -- registered by the root holder | `ffae328c6fa5d6a7696fad3a9f6eb26e0568e4978cb6656dd7c9d0c3b14c3e63` | 2026-12-13 20:16:36 |
| `entity::6af9fe44012241e79c3718bf` | v76 | package #0 1.58.0 admitted (platformHash `d0a17c3e...`) -- mandates: the platform declares what an AI actor may be mandated to do | `265868592fbcbdf3ed4c4fcb0c5b496315770ed7b107af33a29f5b20109039dd` | 2026-12-13 20:54:52 |
| `entity::6af9fe44012241e79c3718bf` | v77 | package #0 1.59.0 admitted (platformHash `09e2420a...`) -- held drafts: a person bound to the act affirms an AI actor's draft | `9632b25996056fdb8f23b915c5c3121b8e8089edfd51a10c24ff6e601f151463` | 2026-12-13 21:23:10 |
| `entity::6af9fe44012241e79c3718bf` | v78 | package #0 1.60.0 admitted (platformHash `d4811f56...`) -- the mandates in force readable through the kernel's reader | `5b17294f0fb094f1ffac0f0880a171c8d150f2827cf9bb8e0b9e089e04141fac` | 2026-12-13 21:57:06 |
| `entity::6af9fe44012241e79c3718bf` | v104 | Chain_Export_Completed: a data subject's own book (`entity::6b28b843912d9e771cc4a67c`), the third domain -- case V13 | `1fcb92a3fe7e05ce8ee0c6834f0379cb9979ebff86f7f8d7891df648f0fd8ea5` | 2026-12-21 23:16:53 |
| `entity::6af9fe44012241e79c3718bf` | v105 | Chain_Export_Completed: an AI company's book (`entity::6b28b3a5cbdb70a78269c158`), the third domain -- case V14 | `a1ff6e8d58b78c22b08402601f80fb7261821efc71d010157d6c880006e4ec76` | 2026-12-21 23:17:02 |
| `entity::6af9fe44012241e79c3718bf` | v106 | package #0 1.71.0 admitted (platformHash `a13e0a11...`) -- one judge: the order a proposal is judged in is pinned (`kernel/judge.js`, admission rules 1.57.0) | `c3f61f097dac0629cf25b413894b9c25c434a18c353d1b4d661afdc5674f8077` | 2026-12-24 19:59:08 |
| `entity::6af9fe44012241e79c3718bf` | v107 | package #0 1.72.0 admitted (platformHash `5b2484ba...`) -- grammar 1.17.0, the MODEL basis: a law package's own record model, labelled, never the regulation's | `83a02ef0dff8367d1bc7e2c649f02e71784a50855f8e0abf9a90b08500a1de8c` | 2026-12-26 21:14:26 |

## .Glyph files

The three descriptions the kernel judges by -- the shared ISA (the vocabulary of
events, subjects and states), the frame ABI (the 160-byte frame layout) and the
conditions grammar (the closed list of kinds a condition may take). Each is identified
by the SHA-256 of its own canonical JSON and names the version before it, so each forms
a chain. The files are in [glyph/](glyph/); `node verify-glyph.js` recomputes every hash
and checks each chain against these rows. A failover kernel must hold exactly these
versions before it can become authoritative. Published 2026-11-17; rows are only ever added.

| File | Version | Hash | Previous | Published |
|------|---------|------|----------|-----------|
| `invari.shared-isa` | 1.0.0 | `cbc14faac275ec260ea199caaeb78f217ea94ce6868ce2e4b947c6729af614e8` | -- (first) | 2026-11-17 |
| `invari.shared-isa` | 1.1.0 | `9298ff13e7d39d696732f48f2c86553cae1fb7a7f48425e99412367e1e6fe134` | 1.0.0 | 2026-11-17 |
| `invari.frame-abi` | 2 | `040e57edc575d035cfccdcb184fc286c3b9d5d8dc62cb43986585f2057df7953` | 1 (never published as a file) | 2026-11-17 |
| `invari.glyph-grammar` | 1.0.0 | `8cce1c232675187e64b8fbf9f7e18d63af77829b60f811e26217cbd89f24ec36` | -- (first) | 2026-11-17 |
| `invari.glyph-grammar` | 1.1.0 | `4fd6cfa8edfe2e0305b869dc19c767e794ab95236824256ab1d44872444858ff` | 1.0.0 | 2026-11-17 |
| `invari.glyph-grammar` | 1.2.0 | `3446cb9bba7962ad40b12bf2707cd3509adc70492dc15391630e2372fec36e5a` | 1.1.0 | 2026-11-21 |
| `invari.glyph-grammar` | 1.3.0 | `7a290b0f0236d58aaa916cf3787eb82c38b7c0dda53a60503779a1da6c73c2cd` | 1.2.0 | 2026-11-21 |
| `invari.glyph-grammar` | 1.4.0 | `02edcd1039d1cc29312b2ee11316b7f28f759852cd9b5ff68615ff3ab84e319a` | 1.3.0 | 2026-11-21 |
| `invari.glyph-grammar` | 1.5.0 | `599996ba086f6e9771ddc73eafb1db4df265e89d4821ca55591cfdcc51827ae9` | 1.4.0 | 2026-11-21 |
| `invari.glyph-grammar` | 1.6.0 | `d699b29b3609c70a207fe0e58300e522befebce1e7465339ffa0e31bd07cb979` | 1.5.0 | 2026-11-21 |
| `invari.glyph-grammar` | 1.7.0 | `cd80cd38f713bd7e3876e4ce51b4b2a37a83d813df53fb89737929adf62c92bb` | 1.6.0 | 2026-11-23 |
| `invari.glyph-grammar` | 1.8.0 | `3b464ee76aec29c5c8307de9da8865b8cea119ea539850b6e3da78c3a2ef673a` | 1.7.0 | 2026-11-23 |
| `invari.glyph-grammar` | 1.9.0 | `30be16966fdf39b42a26b554edd42ace9a3aa775474778aab56ada09e7523db8` | 1.8.0 | 2026-11-23 |
| `invari.glyph-grammar` | 1.10.0 | `9b72774ffc58540a602bcc12714b13f9223e9bfbc7509a884846223dd381d253` | 1.9.0 | 2026-11-29 |
| `invari.glyph-grammar` | 1.11.0 | `b64d72d8cadf7c9836ee024b3bd3f6cb3a1cc052c42d7f117a9ee960ccb46e23` | 1.10.0 | 2026-11-29 |
| `invari.shared-isa` | 1.2.0 | `65eb8ad452781ebf3b8cf5c24077400f4e730421a67134757c4ef0565d981726` | 1.1.0 | 2026-11-29 |
| `invari.frame-abi` | 3 | `79063950841e0e717a8f35e254eb11fc4d8cc8d68da929212090da070849f68e` | 2 | 2026-11-29 |
| `invari.glyph-grammar` | 1.12.0 | `fa778d737d78eac16ee0ebf48aae75cdd8502af2ffddefd421f6d630458c37ff` | 1.11.0 | 2026-11-29 |
| `invari.glyph-grammar` | 1.13.0 | `5ec6a47e0b2eb85ed0f85e800da772919729ddcd533477a240719e0fd01c34ea` | 1.12.0 | 2026-11-29 |
| `invari.glyph-grammar` | 1.14.0 | `bdbb90ded5e875f078ad5a1667c07933792aed9cb5ae7ff06275d94d6b93c358` | 1.13.0 | 2026-12-01 |
