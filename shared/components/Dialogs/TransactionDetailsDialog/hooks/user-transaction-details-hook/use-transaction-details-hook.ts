"use client";
import {ITransactionDetails} from "@/shared/types/interfaces/transaction-details";
import useSWR from "swr";
import {baseFetch} from "@/shared/api/base/base-fetch";
import {useEffect} from "react";
import {useWebsocket} from "@/shared/hooks/use-websocket/use-websocket";

export const useTransactionDetails = (orderId: string) => {
  const {data: transaction, mutate} = useSWR(`user/transactions/${orderId}`, baseFetch<ITransactionDetails>);
  const {addListener} = useWebsocket();

  useEffect(() => {
    addListener({
      action: 'DEPOSIT', update: (data) => {
        if (data.data.orderId !== orderId) return;
        mutate();
      }
    })
  }, [addListener, mutate, orderId])


  return {transaction: transaction?.data};
};
