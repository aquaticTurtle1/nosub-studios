# Nemotron 3.5 Transcribe

## OpenAPI Specification

```yaml
openapi: 3.0.1
info:
  title: ''
  description: ''
  version: 1.0.0
paths:
  /api/v1/jobs/createTask:
    post:
      summary: Nemotron 3.5 Transcribe
      deprecated: false
      description: >-
        Transcribe speech to text with Nemotron 3.5 Transcribe, KIE hosted. Send
        a public audio URL, or a video with an audio track, and get the
        transcript; the spoken language is detected automatically. Optionally
        add word-level timestamps with speaker labels, or translate the speech
        instead. The model uses the parameter
        `model=nvidia/nemotron-3-5-transcribe`. Try it online and see pricing on
        the [Nemotron 3.5 Transcribe API
        page](https://kie.ai/nemotron-3-5-transcribe).


        ## Capabilities


        - Transcription in 40 languages, detected automatically

        - Word-level timestamps with speaker labels (`timestamps: true`)

        - Speech translation to or from English (`target_language`)

        - Input: MP3, WAV, M4A/AAC, FLAC, OGG/Opus, WEBM, or an MP4/MOV video
        with an audio track; up to 60 minutes and 200 MB per file

        - Whole-file transcription; streaming is not supported


        ## Choosing parameters


        - Plain transcription: send only `audio_url`.

        - Timestamps and speakers: add `timestamps: true`. The result file then
        includes every word's start and end time and a speaker label.
        Transcription only.

        - Translation: set `target_language` to the output language. Translation
        is supported to or from English: speech in another language into English
        (`en`), or English speech into any other listed language. Translation
        between two non-English languages may work but is not guaranteed; for
        best quality, translate into English. `target_language` and `timestamps:
        true` cannot be used in the same request.

        - `audio_url` must be directly downloadable without login. Avoid signed
        links that expire within a few minutes, and make sure large files can be
        downloaded within 3 minutes.


        Supported transcription languages: English, Chinese (Mandarin),
        Japanese, Korean, French, German, Spanish, Portuguese, Italian, Russian,
        Dutch, Polish, Czech, Slovak, Hindi, Bulgarian, Croatian, Danish,
        Estonian, Finnish, Hungarian, Latvian, Lithuanian, Romanian, Slovenian,
        Swedish, Thai, Turkish, Ukrainian, Arabic, Bengali, Greek, Hebrew,
        Indonesian, Maltese, Marathi, Tagalog, Tamil, Telugu, Vietnamese.


        ## Result format


        When the task succeeds, [Get Task
        Details](/market/common/get-task-detail) returns `resultJson` as a JSON
        string with a `resultObject`:


        ```json

        {
          "code": 200,
          "msg": "success",
          "data": {
            "taskId": "task_nemotron_1762345821000",
            "model": "nvidia/nemotron-3-5-transcribe",
            "state": "success",
            "param": "{\"model\": \"nvidia/nemotron-3-5-transcribe\", \"callBackUrl\": \"https://your-domain.com/api/callback\", \"input\": \"{\\\"audio_url\\\": \\\"https://your-domain.com/audio/team-meeting.mp3\\\", \\\"timestamps\\\": true}\"}",
            "resultJson": "{\"resultObject\": {\"text\": \"Thanks for joining, everyone. Let's start with the launch checklist for Friday.\", \"duration\": 12.64, \"url\": \"https://tempfile.aiquickdraw.com/example/transcript-result.json\", \"expires_at\": \"2026-11-19T12:30:23Z\"}}",
            "failCode": "",
            "failMsg": "",
            "costTime": 3,
            "completeTime": 1762345824000,
            "createTime": 1762345821000,
            "updateTime": 1762345824000
          }
        }

        ```


        `resultObject` fields:


        - `text`: the full transcript, or the translation when `target_language`
        is set. With timestamps on, this is plain text without speaker tags

        - `duration`: audio length in seconds, measured from the decoded audio;
        credits are charged per second of this value

        - `url`: the full result as a JSON file (structure below)

        - `expires_at`: when `url` expires (about 14 days after completion).
        Download the file before then if you need to keep it


        Result file at `url` (example with `timestamps: true`):


        ```json

        {
          "task": "transcribe",
          "duration": 12.64,
          "text": "Thanks for joining, everyone. Sure, let's start.",
          "text_with_speakers": "<spk:0> Thanks for joining, everyone. <spk:1> Sure, let's start.",
          "words": [
            {
              "word": "Thanks",
              "start": 0.32,
              "end": 0.61,
              "speaker": "0"
            },
            {
              "word": "for",
              "start": 0.61,
              "end": 0.74,
              "speaker": "0"
            },
            {
              "word": "joining,",
              "start": 0.74,
              "end": 1.18,
              "speaker": "0"
            },
            {
              "word": "everyone.",
              "start": 1.18,
              "end": 1.83,
              "speaker": "0"
            },
            {
              "word": "Sure,",
              "start": 2.46,
              "end": 2.8,
              "speaker": "1"
            },
            {
              "word": "let's",
              "start": 2.84,
              "end": 3.07,
              "speaker": "1"
            },
            {
              "word": "start.",
              "start": 3.07,
              "end": 3.52,
              "speaker": "1"
            }
          ],
          "diarization": [
            {
              "speaker": 0,
              "start": 0.32,
              "end": 1.83
            },
            {
              "speaker": 1,
              "start": 2.46,
              "end": 3.52
            }
          ]
        }

        ```


        - `task`: `transcribe` or `translate`

        - `text`, `duration`: same as in `resultObject`

        - `text_with_speakers`: transcript with speaker tags `<spk:N>`; only
        with `timestamps: true`

        - `words`: start and end time in seconds from the beginning of the
        audio, and speaker label, for each word (each character for Chinese);
        only with `timestamps: true`

        - `diarization`: speaker turns detected from the audio; only with
        `timestamps: true`

        - `silent`: `true` when the audio has almost no sound; `text` is then an
        empty string

        - `truncated`: `true` when the output hit the length limit for the audio
        duration. This usually means the output repeats itself, so discard or
        review such results


        ## Good to know


        - Speaker labels start at `0`. Voices that sound very different (for
        example male and female) separate well; similar voices may be merged
        into one speaker.

        - Word timestamps: end times are typically within a few hundredths of a
        second; start times can be off by around half a second, more for
        English.

        - Running the same audio twice can produce small wording differences
        (for example "but is" and "but it's"); do not rely on exact text matches
        to detect duplicates.

        - In Chinese output, foreign names are usually transliterated, and some
        model numbers may be written out in characters.


        ## Common failure messages


        | failMsg | Cause |

        |---|---|

        | Audio fetch failed. Check access settings or use our File Upload API
        instead. | The URL returns 4xx or the domain cannot be resolved |

        | The request failed because the audio format is not supported by the
        API. | No decodable audio: not an audio file, a video without an audio
        track, an empty or too short file |

        | The audio file exceeds the maximum allowed size of 200 MB. | File
        larger than 200 MB |

        | The audio exceeds the maximum allowed duration of 60 minutes. | Audio
        longer than 60 minutes; split it and submit the parts |


        ## Query Task Status


        After submitting a task, use the unified query endpoint to check
        progress and retrieve results:


        <Card title="Get Task Details" icon="lucide-search"
        href="/market/common/get-task-detail">
          Learn how to query task status and retrieve generation results
        </Card>


        ::: tip[]

        For production use, we recommend using the `callBackUrl` parameter to
        receive automatic notifications when the task completes, rather than
        polling the status endpoint.

        :::


        ## Related Resources


        <CardGroup cols={3}>
          <Card title="Market Overview" icon="lucide-store" href="/market/quickstart">
            Explore all available models
          </Card>
          <Card title="File Upload API" icon="lucide-cog" href="/file-upload-api/quickstart">
            Learn how to upload and manage files
          </Card>
          <Card title="Common API" icon="lucide-webhook" href="/common-api/get-account-credits">
            Check credits and account usage
          </Card>
        </CardGroup>
      operationId: playground_385
      tags:
        - docs/en/Market/Music Models/NVIDIA
      parameters: []
      requestBody:
        content:
          application/json:
            schema:
              type: object
              additionalProperties: false
              required:
                - model
                - input
              properties:
                model:
                  type: string
                  enum:
                    - nvidia/nemotron-3-5-transcribe
                  default: nvidia/nemotron-3-5-transcribe
                  description: >-
                    The model name used for generation. This endpoint must use
                    `nvidia/nemotron-3-5-transcribe`.
                callBackUrl:
                  type: string
                  format: uri
                  description: >-
                    Callback URL for task completion notifications. Optional
                    parameter. If provided, the system will send a POST request
                    to this URL when the task completes, whether it succeeds or
                    fails. If omitted, no callback notification will be sent.
                  example: https://your-domain.com/api/callback
                input:
                  type: object
                  additionalProperties: false
                  description: Input parameters for the generation task.
                  properties:
                    audio_url:
                      type: string
                      format: uri
                      description: >-
                        Public URL of the audio to transcribe, or of a video
                        with an audio track (only the sound is used). Must be
                        directly downloadable without login; upload local files
                        with the File Upload API first. Formats: MP3, WAV,
                        M4A/AAC, FLAC, OGG/Opus, WEBM, MP4, MOV. Up to 60
                        minutes and 200 MB.
                      example: >-
                        https://static.aiquickdraw.com/tools/example/1793873594707_8fvLCiGf.mp3
                    timestamps:
                      type: boolean
                      description: >-
                        When `true`, the result file also includes word-level
                        start and end times (seconds) and speaker labels
                        (`text_with_speakers`, `words`, `diarization`).
                        Transcription only; cannot be combined with
                        `target_language`. Default `false`.
                      example: true
                      default: false
                    target_language:
                      type: string
                      enum:
                        - en
                        - zh
                        - ja
                        - ko
                        - fr
                        - de
                        - es
                        - pt
                        - it
                        - ru
                        - nl
                        - pl
                        - cs
                        - sk
                        - hi
                        - bg
                        - hr
                        - da
                        - et
                        - fi
                        - hu
                        - lv
                        - lt
                        - ro
                        - sl
                        - sv
                        - th
                        - uk
                        - ar
                        - el
                        - he
                        - mt
                      description: >-
                        Omit to transcribe in the spoken language. Set it to
                        translate the speech into this language instead.
                        Translation is supported to or from English: non-English
                        speech into English (`en`), or English speech into
                        another listed language. Cannot be combined with
                        `timestamps: true`.


                        Options: en = English; zh = Chinese; ja = Japanese; ko =
                        Korean; fr = French; de = German; es = Spanish; pt =
                        Portuguese; it = Italian; ru = Russian; nl = Dutch; pl =
                        Polish; cs = Czech; sk = Slovak; hi = Hindi; bg =
                        Bulgarian; hr = Croatian; da = Danish; et = Estonian; fi
                        = Finnish; hu = Hungarian; lv = Latvian; lt =
                        Lithuanian; ro = Romanian; sl = Slovenian; sv = Swedish;
                        th = Thai; uk = Ukrainian; ar = Arabic; el = Greek; he =
                        Hebrew; mt = Maltese
                      example: en
                  required:
                    - audio_url
            example:
              model: nvidia/nemotron-3-5-transcribe
              callBackUrl: https://your-domain.com/api/callback
              input:
                audio_url: >-
                  https://static.aiquickdraw.com/tools/example/1793873594707_8fvLCiGf.mp3
                timestamps: true
      responses:
        '200':
          description: Request Successful
          content:
            application/json:
              schema:
                type: object
                required:
                  - data
                properties:
                  code:
                    type: integer
                    description: >-
                      Response status code


                      - **200**: Success - Request has been processed
                      successfully

                      - **401**: Unauthorized - Authentication credentials are
                      missing or invalid

                      - **402**: Insufficient Credits - Account does not have
                      enough credits to perform the operation

                      - **404**: Not Found - The requested resource or endpoint
                      does not exist

                      - **422**: Validation Error - The request parameters
                      failed validation checks

                      - **429**: Rate Limited - Request limit has been exceeded
                      for this resource

                      - **433**: Request Limit - Sub-key Usage Exceeds Limit

                      - **455**: Service Unavailable - System is currently
                      undergoing maintenance

                      - **500**: Server Error - An unexpected error occurred
                      while processing the request

                      - **501**: Generation Failed - Content generation task
                      failed

                      - **505**: Feature Disabled - The requested feature is
                      currently disabled
                    enum:
                      - 200
                      - 401
                      - 402
                      - 404
                      - 422
                      - 429
                      - 433
                      - 455
                      - 500
                      - 501
                      - 505
                  msg:
                    type: string
                    description: Response message, error description when failed
                    example: success
                  data:
                    type: object
                    required:
                      - taskId
                    properties:
                      taskId:
                        type: string
                        description: >-
                          Task ID, can be used with Get Task Details endpoint to
                          query task status
                title: response not with recordId
              example:
                code: 200
                msg: success
                data:
                  taskId: task_nemotron_1762345821000
          headers: {}
          x-apidog-name: 成功
      security:
        - BearerAuth: []
          x-apidog:
            schemeGroups:
              - id: kn8M4YUlc5i0A0179ezwx
                schemeIds:
                  - BearerAuth
            required: true
            use:
              id: kn8M4YUlc5i0A0179ezwx
            scopes:
              kn8M4YUlc5i0A0179ezwx:
                BearerAuth: []
      x-apidog-folder: docs/en/Market/Music Models/NVIDIA
      x-apidog-status: released
      x-run-in-apidog: https://app.apidog.com/web/project/1184766/apis/api-46578959-run
components:
  schemas: {}
  securitySchemes:
    BearerAuth:
      type: bearer
      scheme: bearer
      bearerFormat: API Key
      description: >-
        All API requests require a Bearer Token. Add the header `Authorization:
        Bearer YOUR_API_KEY` to authenticate requests.
    BearerAuth1:
      type: bearer
      scheme: bearer
      bearerFormat: API Key
      description: >-
        所有 API 请求都需要 Bearer Token。请在请求头中添加 `Authorization: Bearer YOUR_API_KEY`
        进行身份验证。
servers:
  - url: https://api.kie.ai
    description: 正式环境
security:
  - BearerAuth: []
    x-apidog:
      schemeGroups:
        - id: kn8M4YUlc5i0A0179ezwx
          schemeIds:
            - BearerAuth
      required: true
      use:
        id: kn8M4YUlc5i0A0179ezwx
      scopes:
        kn8M4YUlc5i0A0179ezwx:
          BearerAuth: []

```
