'use client'
import { IDialogProps } from '@/shared/types/interfaces/dialog-props.interface'
import React, { FC } from 'react'
import Dialog from '../Dialog'
import { ISelfValidateResponse } from '@/shared/types/interfaces/self-validate-response.interface'

interface Props extends IDialogProps {
    data: ISelfValidateResponse | null
}

const SelfValidateDialog: FC<Props> = (props) => {
    const { data } = props

    if (!data) {
        return (
            <Dialog title="Self Validation" {...props}>
                <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
            </Dialog>
        )
    }

    const getLogItemIcon = (logText: string) => {
        if (logText.includes('failed') || logText.includes('insufficient')) {
            return (
                <svg className="w-4 h-4 text-red-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
            )
        } else if (logText.includes('successfully passed') || logText.includes('successfully rejected')) {
            return (
                <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
            )
        } else {
            return (
                <svg className="w-4 h-4 text-blue-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
            )
        }
    }

    const getLogItemColor = (logText: string) => {
        if (logText.includes('failed') || logText.includes('insufficient')) {
            return 'text-red-400'
        } else if (logText.includes('successfully passed') || logText.includes('successfully rejected')) {
            return 'text-green-400'
        } else {
            return 'text-white/70'
        }
    }

    return (
        <Dialog title="Self Validation Results" {...props} className="max-w-[800px]">
            <div className="flex flex-col gap-4">
                {/* Status Header */}
                <div className={`flex items-center gap-3 p-4 rounded-lg ${data.success ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
                    {data.success ? (
                        <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                    ) : (
                        <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                    )}
                    <div className="flex flex-col">
                        <span className={`font-gilroy font-bold text-[16px] leading-[20px] ${data.success ? 'text-green-400' : 'text-red-400'}`}>
                            {data.success ? 'Validation Successful' : 'Validation Failed'}
                        </span>
                        <span className="text-[12px] text-white/60 font-gilroy">
                            {data.log.length} validation steps executed
                        </span>
                    </div>
                </div>

                {/* Log Items */}
                <div className="max-h-[500px] overflow-y-auto scrollbar-hide flex flex-col gap-2">
                    {data.log.map((logItem, index) => {
                        // Check if this is JSON data
                        const isJson = logItem.trim().startsWith('{')
                        
                        if (isJson) {
                            try {
                                const jsonData = JSON.parse(logItem)
                                const hasRawResponse = jsonData.raw_response || jsonData['raw response']
                                const rawResponse = hasRawResponse ? (jsonData.raw_response || jsonData['raw response']) : null
                                const httpCode = jsonData.curlInfo?.http_code
                                const isError = httpCode && (httpCode >= 400 || httpCode === 500)
                                
                                return (
                                    <div key={index} className="bg-[#FFFFFF08] rounded-lg p-3">
                                        {/* Show raw response error/status if exists */}
                                        {rawResponse && (
                                            <div className={`mb-3 p-3 rounded-lg border ${isError ? 'bg-red-500/10 border-red-500/30' : 'bg-blue-500/10 border-blue-500/30'}`}>
                                                <div className="flex items-center gap-2 mb-2">
                                                    {isError ? (
                                                        <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                                        </svg>
                                                    ) : (
                                                        <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                                        </svg>
                                                    )}
                                                    <span className={`font-gilroy font-semibold text-[12px] ${isError ? 'text-red-400' : 'text-blue-400'}`}>
                                                        {isError ? `HTTP ${httpCode} - Error Response` : `HTTP ${httpCode} - Response`}
                                                    </span>
                                                </div>
                                                <pre className="text-[11px] text-white/80 font-mono whitespace-pre-wrap break-words">
                                                    {typeof rawResponse === 'string' ? rawResponse : JSON.stringify(JSON.parse(rawResponse), null, 2)}
                                                </pre>
                                            </div>
                                        )}
                                        
                                        <details className="cursor-pointer">
                                            <summary className="font-gilroy font-semibold text-[12px] text-primary select-none hover:text-primary/80 transition-colors">
                                                📊 Full Request Details #{index + 1}
                                            </summary>
                                            <pre className="mt-2 text-[10px] text-white/70 overflow-x-auto scrollbar-hide font-mono">
                                                {JSON.stringify(jsonData, null, 2)}
                                            </pre>
                                        </details>
                                    </div>
                                )
                            } catch (e) {
                                // If JSON parsing fails, render as normal text
                            }
                        }

                        return (
                            <div key={index} className="flex items-start gap-2 bg-[#FFFFFF08] rounded-lg p-3 hover:bg-[#FFFFFF12] transition-colors">
                                {getLogItemIcon(logItem)}
                                <span className={`font-gilroy text-[13px] leading-[18px] ${getLogItemColor(logItem)}`}>
                                    {logItem}
                                </span>
                            </div>
                        )
                    })}
                </div>

                {/* Summary Stats */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10">
                    <div className="flex flex-col items-center gap-1 p-3 bg-[#FFFFFF08] rounded-lg">
                        <span className="text-[24px] font-gilroy font-bold text-green-400">
                            {data.log.filter(log => log.includes('successfully passed')).length}
                        </span>
                        <span className="text-[11px] text-white/60 font-gilroy">Passed</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 p-3 bg-[#FFFFFF08] rounded-lg">
                        <span className="text-[24px] font-gilroy font-bold text-red-400">
                            {data.log.filter(log => {
                                if (log.includes('failed')) return true;
                                // Check if it's a JSON with error HTTP status
                                if (log.trim().startsWith('{')) {
                                    try {
                                        const jsonData = JSON.parse(log);
                                        const httpCode = jsonData.curlInfo?.http_code;
                                        return httpCode && (httpCode >= 400 || httpCode === 500);
                                    } catch (e) {
                                        return false;
                                    }
                                }
                                return false;
                            }).length}
                        </span>
                        <span className="text-[11px] text-white/60 font-gilroy">Failed</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 p-3 bg-[#FFFFFF08] rounded-lg">
                        <span className="text-[24px] font-gilroy font-bold text-blue-400">
                            {data.log.filter(log => !log.includes('failed') && !log.includes('successfully passed') && !log.trim().startsWith('{')).length}
                        </span>
                        <span className="text-[11px] text-white/60 font-gilroy">Info</span>
                    </div>
                </div>
            </div>
        </Dialog>
    )
}

export default SelfValidateDialog
