import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Cancel Job",
					"value": "Cancel Job",
					"action": "Cancel Job",
					"description": "<p>The CancelJob operation cancels an unfinished job.</p> <note> <p>You can only cancel a job that has a status of <code>Submitted</code>. To prevent a pipeline from starting to process a job while you're getting the job identifier, use <a>UpdatePipelineStatus</a> to temporarily pause the pipeline.</p> </note>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2012-09-25/jobs/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "Read Job",
					"value": "Read Job",
					"action": "Read Job",
					"description": "The ReadJob operation returns detailed information about a job.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2012-09-25/jobs/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "Create Job",
					"value": "Create Job",
					"action": "Create Job",
					"description": "<p>When you create a job, Elastic Transcoder returns JSON data that includes the values that you specified plus information about the job that is created.</p> <p>If you have specified more than one output for your jobs (for example, one output for the Kindle Fire and another output for the Apple iPhone 4s), you currently must use the Elastic Transcoder API to list the jobs (as opposed to the AWS Console).</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2012-09-25/jobs"
						}
					}
				},
				{
					"name": "Create Pipeline",
					"value": "Create Pipeline",
					"action": "Create Pipeline",
					"description": "The CreatePipeline operation creates a pipeline with settings that you specify.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2012-09-25/pipelines"
						}
					}
				},
				{
					"name": "List Pipelines",
					"value": "List Pipelines",
					"action": "List Pipelines",
					"description": "The ListPipelines operation gets a list of the pipelines associated with the current AWS account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2012-09-25/pipelines"
						}
					}
				},
				{
					"name": "Create Preset",
					"value": "Create Preset",
					"action": "Create Preset",
					"description": "<p>The CreatePreset operation creates a preset with settings that you specify.</p> <important> <p>Elastic Transcoder checks the CreatePreset settings to ensure that they meet Elastic Transcoder requirements and to determine whether they comply with H.264 standards. If your settings are not valid for Elastic Transcoder, Elastic Transcoder returns an HTTP 400 response (<code>ValidationException</code>) and does not create the preset. If the settings are valid for Elastic Transcoder but aren't strictly compliant with the H.264 standard, Elastic Transcoder creates the preset and returns a warning message in the response. This helps you determine whether your settings comply with the H.264 standard while giving you greater flexibility with respect to the video that Elastic Transcoder produces.</p> </important> <p>Elastic Transcoder uses the H.264 video-compression format. For more information, see the International Telecommunication Union publication <i>Recommendation ITU-T H.264: Advanced video coding for generic audiovisual services</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2012-09-25/presets"
						}
					}
				},
				{
					"name": "List Presets",
					"value": "List Presets",
					"action": "List Presets",
					"description": "The ListPresets operation gets a list of the default presets included with Elastic Transcoder and the presets that you've added in an AWS region.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2012-09-25/presets"
						}
					}
				},
				{
					"name": "Delete Pipeline",
					"value": "Delete Pipeline",
					"action": "Delete Pipeline",
					"description": "<p>The DeletePipeline operation removes a pipeline.</p> <p> You can only delete a pipeline that has never been used or that is not currently in use (doesn't contain any active jobs). If the pipeline is currently in use, <code>DeletePipeline</code> returns an error. </p>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2012-09-25/pipelines/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "Read Pipeline",
					"value": "Read Pipeline",
					"action": "Read Pipeline",
					"description": "The ReadPipeline operation gets detailed information about a pipeline.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2012-09-25/pipelines/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "Update Pipeline",
					"value": "Update Pipeline",
					"action": "Update Pipeline",
					"description": "<p> Use the <code>UpdatePipeline</code> operation to update settings for a pipeline.</p> <important> <p>When you change pipeline settings, your changes take effect immediately. Jobs that you have already submitted and that Elastic Transcoder has not started to process are affected in addition to jobs that you submit after you change settings. </p> </important>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/2012-09-25/pipelines/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "Delete Preset",
					"value": "Delete Preset",
					"action": "Delete Preset",
					"description": "<p>The DeletePreset operation removes a preset that you've added in an AWS region.</p> <note> <p>You can't delete the default presets that are included with Elastic Transcoder.</p> </note>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2012-09-25/presets/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "Read Preset",
					"value": "Read Preset",
					"action": "Read Preset",
					"description": "The ReadPreset operation gets detailed information about a preset.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2012-09-25/presets/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "List Jobs By Pipeline",
					"value": "List Jobs By Pipeline",
					"action": "List Jobs By Pipeline",
					"description": "<p>The ListJobsByPipeline operation gets a list of the jobs currently in a pipeline.</p> <p>Elastic Transcoder returns all of the jobs currently in the specified pipeline. The response body contains one element for each job that satisfies the search criteria.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2012-09-25/jobsByPipeline/{{$parameter[\"PipelineId\"]}}"
						}
					}
				},
				{
					"name": "List Jobs By Status",
					"value": "List Jobs By Status",
					"action": "List Jobs By Status",
					"description": "The ListJobsByStatus operation gets a list of jobs that have a specified status. The response body contains one element for each job that satisfies the search criteria.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2012-09-25/jobsByStatus/{{$parameter[\"Status\"]}}"
						}
					}
				},
				{
					"name": "Update Pipeline Notifications",
					"value": "Update Pipeline Notifications",
					"action": "Update Pipeline Notifications",
					"description": "<p>With the UpdatePipelineNotifications operation, you can update Amazon Simple Notification Service (Amazon SNS) notifications for a pipeline.</p> <p>When you update notifications for a pipeline, Elastic Transcoder returns the values that you specified in the request.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2012-09-25/pipelines/{{$parameter[\"Id\"]}}/notifications"
						}
					}
				},
				{
					"name": "Update Pipeline Status",
					"value": "Update Pipeline Status",
					"action": "Update Pipeline Status",
					"description": "<p>The UpdatePipelineStatus operation pauses or reactivates a pipeline, so that the pipeline stops or restarts the processing of jobs.</p> <p>Changing the pipeline status is useful if you want to cancel one or more jobs. You can't cancel jobs after Elastic Transcoder has started processing them; if you pause the pipeline to which you submitted the jobs, you have more time to get the job IDs for the jobs that you want to cancel, and to send a <a>CancelJob</a> request. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2012-09-25/pipelines/{{$parameter[\"Id\"]}}/status"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /2012-09-25/jobs/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Job"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "<p>The identifier of the job that you want to cancel.</p> <p>To get a list of the jobs (including their <code>jobId</code>) that have a status of <code>Submitted</code>, use the <a>ListJobsByStatus</a> API action.</p>",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Job"
					]
				}
			}
		},
		{
			"displayName": "GET /2012-09-25/jobs/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Read Job"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The identifier of the job for which you want to get detailed information.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Read Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Read Job"
					]
				}
			}
		},
		{
			"displayName": "POST /2012-09-25/jobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pipeline ID",
			"name": "PipelineId",
			"type": "string",
			"default": "",
			"description": "The <code>Id</code> of the pipeline that you want Elastic Transcoder to use for transcoding. The pipeline determines several settings, including the Amazon S3 bucket from which Elastic Transcoder gets the files to transcode and the bucket into which Elastic Transcoder puts the transcoded files.",
			"routing": {
				"send": {
					"property": "PipelineId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Input",
			"name": "Input",
			"type": "json",
			"default": "{\n  \"FrameRate\": {},\n  \"Resolution\": {},\n  \"AspectRatio\": {},\n  \"Interlaced\": {},\n  \"Container\": {},\n  \"Encryption\": {},\n  \"TimeSpan\": {},\n  \"InputCaptions\": {},\n  \"DetectedProperties\": {}\n}",
			"description": "Information about the file that you're transcoding.",
			"routing": {
				"send": {
					"property": "Input",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Inputs",
			"name": "Inputs",
			"type": "json",
			"default": "[\n  {\n    \"FrameRate\": {},\n    \"Resolution\": {},\n    \"AspectRatio\": {},\n    \"Interlaced\": {},\n    \"Container\": {},\n    \"Encryption\": {},\n    \"TimeSpan\": {},\n    \"InputCaptions\": {},\n    \"DetectedProperties\": {}\n  }\n]",
			"description": "A section of the request body that provides information about the files that are being transcoded.",
			"routing": {
				"send": {
					"property": "Inputs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Output",
			"name": "Output",
			"type": "json",
			"default": "{\n  \"ThumbnailPattern\": {},\n  \"ThumbnailEncryption\": {},\n  \"Rotate\": {},\n  \"PresetId\": {},\n  \"SegmentDuration\": {},\n  \"Watermarks\": {},\n  \"AlbumArt\": {},\n  \"Composition\": {},\n  \"Captions\": {},\n  \"Encryption\": {}\n}",
			"description": "The <code>CreateJobOutput</code> structure.",
			"routing": {
				"send": {
					"property": "Output",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Outputs",
			"name": "Outputs",
			"type": "json",
			"default": "[\n  {\n    \"ThumbnailPattern\": {},\n    \"ThumbnailEncryption\": {},\n    \"Rotate\": {},\n    \"PresetId\": {},\n    \"SegmentDuration\": {},\n    \"Watermarks\": {},\n    \"AlbumArt\": {},\n    \"Composition\": {},\n    \"Captions\": {},\n    \"Encryption\": {}\n  }\n]",
			"description": " A section of the request body that provides information about the transcoded (target) files. We recommend that you use the <code>Outputs</code> syntax instead of the <code>Output</code> syntax. ",
			"routing": {
				"send": {
					"property": "Outputs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Output Key Prefix",
			"name": "OutputKeyPrefix",
			"type": "string",
			"default": "",
			"description": "The value, if any, that you want Elastic Transcoder to prepend to the names of all files that this job creates, including output files, thumbnails, and playlists.",
			"routing": {
				"send": {
					"property": "OutputKeyPrefix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Playlists",
			"name": "Playlists",
			"type": "json",
			"default": "[\n  {\n    \"Format\": {},\n    \"OutputKeys\": {},\n    \"HlsContentProtection\": {},\n    \"PlayReadyDrm\": {}\n  }\n]",
			"description": "<p>If you specify a preset in <code>PresetId</code> for which the value of <code>Container</code> is fmp4 (Fragmented MP4) or ts (MPEG-TS), Playlists contains information about the master playlists that you want Elastic Transcoder to create.</p> <p>The maximum number of master playlists in a job is 30.</p>",
			"routing": {
				"send": {
					"property": "Playlists",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "User Metadata",
			"name": "UserMetadata",
			"type": "json",
			"default": "{}",
			"description": "User-defined metadata that you want to associate with an Elastic Transcoder job. You specify metadata in <code>key/value</code> pairs, and you can add up to 10 <code>key/value</code> pairs per job. Elastic Transcoder does not guarantee that <code>key/value</code> pairs are returned in the same order in which you specify them.",
			"routing": {
				"send": {
					"property": "UserMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "POST /2012-09-25/pipelines",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pipeline"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "<p>The name of the pipeline. We recommend that the name be unique within the AWS account, but uniqueness is not enforced.</p> <p>Constraints: Maximum 40 characters.</p>",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pipeline"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input Bucket",
			"name": "InputBucket",
			"type": "string",
			"default": "",
			"description": "The Amazon S3 bucket in which you saved the media files that you want to transcode.",
			"routing": {
				"send": {
					"property": "InputBucket",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Output Bucket",
			"name": "OutputBucket",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon S3 bucket in which you want Elastic Transcoder to save the transcoded files. (Use this, or use ContentConfig:Bucket plus ThumbnailConfig:Bucket.)</p> <p>Specify this value when all of the following are true:</p> <ul> <li> <p>You want to save transcoded files, thumbnails (if any), and playlists (if any) together in one bucket.</p> </li> <li> <p>You do not want to specify the users or groups who have access to the transcoded files, thumbnails, and playlists.</p> </li> <li> <p>You do not want to specify the permissions that Elastic Transcoder grants to the files. </p> <important> <p>When Elastic Transcoder saves files in <code>OutputBucket</code>, it grants full control over the files only to the AWS account that owns the role that is specified by <code>Role</code>.</p> </important> </li> <li> <p>You want to associate the transcoded files and thumbnails with the Amazon S3 Standard storage class.</p> </li> </ul> <p>If you want to save transcoded files and playlists in one bucket and thumbnails in another bucket, specify which users can access the transcoded files or the permissions the users have, or change the Amazon S3 storage class, omit <code>OutputBucket</code> and specify values for <code>ContentConfig</code> and <code>ThumbnailConfig</code> instead.</p>",
			"routing": {
				"send": {
					"property": "OutputBucket",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pipeline"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Role",
			"name": "Role",
			"type": "string",
			"default": "",
			"description": "The IAM Amazon Resource Name (ARN) for the role that you want Elastic Transcoder to use to create the pipeline.",
			"routing": {
				"send": {
					"property": "Role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pipeline"
					]
				}
			}
		},
		{
			"displayName": "AWS Kms Key Arn",
			"name": "AwsKmsKeyArn",
			"type": "string",
			"default": "",
			"description": "<p>The AWS Key Management Service (AWS KMS) key that you want to use with this pipeline.</p> <p>If you use either <code>s3</code> or <code>s3-aws-kms</code> as your <code>Encryption:Mode</code>, you don't need to provide a key with your job because a default key, known as an AWS-KMS key, is created for you automatically. You need to provide an AWS-KMS key only if you want to use a non-default AWS-KMS key, or if you are using an <code>Encryption:Mode</code> of <code>aes-cbc-pkcs7</code>, <code>aes-ctr</code>, or <code>aes-gcm</code>.</p>",
			"routing": {
				"send": {
					"property": "AwsKmsKeyArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Notifications",
			"name": "Notifications",
			"type": "json",
			"default": "{\n  \"Completed\": {},\n  \"Warning\": {},\n  \"Error\": {}\n}",
			"description": "<p>The Amazon Simple Notification Service (Amazon SNS) topic or topics to notify in order to report job status.</p> <important> <p>To receive notifications, you must also subscribe to the new topic in the Amazon SNS console.</p> </important>",
			"routing": {
				"send": {
					"property": "Notifications",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Content Config",
			"name": "ContentConfig",
			"type": "json",
			"default": "{\n  \"StorageClass\": {},\n  \"Permissions\": {}\n}",
			"description": "The <code>PipelineOutputConfig</code> structure.",
			"routing": {
				"send": {
					"property": "ContentConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Thumbnail Config",
			"name": "ThumbnailConfig",
			"type": "json",
			"default": "{\n  \"StorageClass\": {},\n  \"Permissions\": {}\n}",
			"description": "The <code>PipelineOutputConfig</code> structure.",
			"routing": {
				"send": {
					"property": "ThumbnailConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pipeline"
					]
				}
			}
		},
		{
			"displayName": "GET /2012-09-25/pipelines",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Pipelines"
					]
				}
			}
		},
		{
			"displayName": "Ascending",
			"name": "Ascending",
			"description": "To list pipelines in chronological order by the date and time that they were created, enter <code>true</code>. To list pipelines in reverse chronological order, enter <code>false</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Ascending",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Pipelines"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "When Elastic Transcoder returns more than one page of results, use <code>pageToken</code> in subsequent <code>GET</code> requests to get each successive page of results. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Pipelines"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Pipelines"
					]
				}
			}
		},
		{
			"displayName": "POST /2012-09-25/presets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Preset"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the preset. We recommend that the name be unique within the AWS account, but uniqueness is not enforced.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Preset"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the preset.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Preset"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Container",
			"name": "Container",
			"type": "string",
			"default": "",
			"description": "The container type for the output file. Valid values include <code>flac</code>, <code>flv</code>, <code>fmp4</code>, <code>gif</code>, <code>mp3</code>, <code>mp4</code>, <code>mpg</code>, <code>mxf</code>, <code>oga</code>, <code>ogg</code>, <code>ts</code>, and <code>webm</code>.",
			"routing": {
				"send": {
					"property": "Container",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Preset"
					]
				}
			}
		},
		{
			"displayName": "Video",
			"name": "Video",
			"type": "json",
			"default": "{\n  \"CodecOptions\": {},\n  \"KeyframesMaxDist\": {},\n  \"FixedGOP\": {},\n  \"BitRate\": {},\n  \"FrameRate\": {},\n  \"MaxFrameRate\": {},\n  \"Resolution\": {},\n  \"AspectRatio\": {},\n  \"MaxWidth\": {},\n  \"MaxHeight\": {},\n  \"DisplayAspectRatio\": {},\n  \"SizingPolicy\": {},\n  \"PaddingPolicy\": {},\n  \"Watermarks\": {}\n}",
			"description": "The <code>VideoParameters</code> structure.",
			"routing": {
				"send": {
					"property": "Video",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Preset"
					]
				}
			}
		},
		{
			"displayName": "Audio",
			"name": "Audio",
			"type": "json",
			"default": "{\n  \"SampleRate\": {},\n  \"BitRate\": {},\n  \"Channels\": {},\n  \"AudioPackingMode\": {},\n  \"CodecOptions\": {}\n}",
			"description": "Parameters required for transcoding audio.",
			"routing": {
				"send": {
					"property": "Audio",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Preset"
					]
				}
			}
		},
		{
			"displayName": "Thumbnails",
			"name": "Thumbnails",
			"type": "json",
			"default": "{\n  \"Interval\": {},\n  \"Resolution\": {},\n  \"AspectRatio\": {},\n  \"MaxWidth\": {},\n  \"MaxHeight\": {},\n  \"SizingPolicy\": {},\n  \"PaddingPolicy\": {}\n}",
			"description": "Thumbnails for videos.",
			"routing": {
				"send": {
					"property": "Thumbnails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Preset"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Preset"
					]
				}
			}
		},
		{
			"displayName": "GET /2012-09-25/presets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Presets"
					]
				}
			}
		},
		{
			"displayName": "Ascending",
			"name": "Ascending",
			"description": "To list presets in chronological order by the date and time that they were created, enter <code>true</code>. To list presets in reverse chronological order, enter <code>false</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Ascending",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Presets"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "When Elastic Transcoder returns more than one page of results, use <code>pageToken</code> in subsequent <code>GET</code> requests to get each successive page of results. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Presets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Presets"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2012-09-25/pipelines/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Pipeline"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The identifier of the pipeline that you want to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Pipeline"
					]
				}
			}
		},
		{
			"displayName": "GET /2012-09-25/pipelines/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Read Pipeline"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The identifier of the pipeline to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Read Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Read Pipeline"
					]
				}
			}
		},
		{
			"displayName": "PUT /2012-09-25/pipelines/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The ID of the pipeline that you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "<p>The name of the pipeline. We recommend that the name be unique within the AWS account, but uniqueness is not enforced.</p> <p>Constraints: Maximum 40 characters</p>",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Input Bucket",
			"name": "InputBucket",
			"type": "string",
			"default": "",
			"description": "The Amazon S3 bucket in which you saved the media files that you want to transcode and the graphics that you want to use as watermarks.",
			"routing": {
				"send": {
					"property": "InputBucket",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "Role",
			"type": "string",
			"default": "",
			"description": "The IAM Amazon Resource Name (ARN) for the role that you want Elastic Transcoder to use to transcode jobs for this pipeline.",
			"routing": {
				"send": {
					"property": "Role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline"
					]
				}
			}
		},
		{
			"displayName": "AWS Kms Key Arn",
			"name": "AwsKmsKeyArn",
			"type": "string",
			"default": "",
			"description": "<p>The AWS Key Management Service (AWS KMS) key that you want to use with this pipeline.</p> <p>If you use either <code>s3</code> or <code>s3-aws-kms</code> as your <code>Encryption:Mode</code>, you don't need to provide a key with your job because a default key, known as an AWS-KMS key, is created for you automatically. You need to provide an AWS-KMS key only if you want to use a non-default AWS-KMS key, or if you are using an <code>Encryption:Mode</code> of <code>aes-cbc-pkcs7</code>, <code>aes-ctr</code>, or <code>aes-gcm</code>.</p>",
			"routing": {
				"send": {
					"property": "AwsKmsKeyArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Notifications",
			"name": "Notifications",
			"type": "json",
			"default": "{\n  \"Completed\": {},\n  \"Warning\": {},\n  \"Error\": {}\n}",
			"description": "<p>The Amazon Simple Notification Service (Amazon SNS) topic or topics to notify in order to report job status.</p> <important> <p>To receive notifications, you must also subscribe to the new topic in the Amazon SNS console.</p> </important>",
			"routing": {
				"send": {
					"property": "Notifications",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Content Config",
			"name": "ContentConfig",
			"type": "json",
			"default": "{\n  \"StorageClass\": {},\n  \"Permissions\": {}\n}",
			"description": "The <code>PipelineOutputConfig</code> structure.",
			"routing": {
				"send": {
					"property": "ContentConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Thumbnail Config",
			"name": "ThumbnailConfig",
			"type": "json",
			"default": "{\n  \"StorageClass\": {},\n  \"Permissions\": {}\n}",
			"description": "The <code>PipelineOutputConfig</code> structure.",
			"routing": {
				"send": {
					"property": "ThumbnailConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2012-09-25/presets/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Preset"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The identifier of the preset for which you want to get detailed information.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Preset"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Preset"
					]
				}
			}
		},
		{
			"displayName": "GET /2012-09-25/presets/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Read Preset"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The identifier of the preset for which you want to get detailed information.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Read Preset"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Read Preset"
					]
				}
			}
		},
		{
			"displayName": "GET /2012-09-25/jobsByPipeline/{PipelineId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs By Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Pipeline ID",
			"name": "PipelineId",
			"required": true,
			"description": "The ID of the pipeline for which you want to get job information.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs By Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Ascending",
			"name": "Ascending",
			"description": " To list jobs in chronological order by the date and time that they were submitted, enter <code>true</code>. To list jobs in reverse chronological order, enter <code>false</code>. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Ascending",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs By Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": " When Elastic Transcoder returns more than one page of results, use <code>pageToken</code> in subsequent <code>GET</code> requests to get each successive page of results. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs By Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs By Pipeline"
					]
				}
			}
		},
		{
			"displayName": "GET /2012-09-25/jobsByStatus/{Status}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs By Status"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"required": true,
			"description": "To get information about all of the jobs associated with the current AWS account that have a given status, specify the following status: <code>Submitted</code>, <code>Progressing</code>, <code>Complete</code>, <code>Canceled</code>, or <code>Error</code>.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs By Status"
					]
				}
			}
		},
		{
			"displayName": "Ascending",
			"name": "Ascending",
			"description": " To list jobs in chronological order by the date and time that they were submitted, enter <code>true</code>. To list jobs in reverse chronological order, enter <code>false</code>. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Ascending",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs By Status"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": " When Elastic Transcoder returns more than one page of results, use <code>pageToken</code> in subsequent <code>GET</code> requests to get each successive page of results. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs By Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs By Status"
					]
				}
			}
		},
		{
			"displayName": "POST /2012-09-25/pipelines/{Id}/notifications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline Notifications"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The identifier of the pipeline for which you want to change notification settings.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline Notifications"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Notifications",
			"name": "Notifications",
			"type": "json",
			"default": "{\n  \"Completed\": {},\n  \"Warning\": {},\n  \"Error\": {}\n}",
			"description": "<p>The Amazon Simple Notification Service (Amazon SNS) topic or topics to notify in order to report job status.</p> <important> <p>To receive notifications, you must also subscribe to the new topic in the Amazon SNS console.</p> </important>",
			"routing": {
				"send": {
					"property": "Notifications",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline Notifications"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline Notifications"
					]
				}
			}
		},
		{
			"displayName": "POST /2012-09-25/pipelines/{Id}/status",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline Status"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The identifier of the pipeline to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Status",
			"name": "Status",
			"type": "string",
			"default": "",
			"description": "<p>The desired status of the pipeline:</p> <ul> <li> <p> <code>Active</code>: The pipeline is processing jobs.</p> </li> <li> <p> <code>Paused</code>: The pipeline is not currently processing jobs.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "Status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline Status"
					]
				}
			}
		},
];
