"use client";
import {ITransactionDetails} from "@/types/transaction-details";
import useSWR from "swr";
import {baseFetch} from "@/lib/base-fetch";
import {useEffect} from "react";
import {useWebsocket} from "@/hooks/use-websocket";
import {SOCKET_ACTIONS} from "@/config";

export const useTransactionDetails = (orderId: string) => {
  const {data: transaction, mutate} = useSWR(`user/transactions/${orderId}`, baseFetch<ITransactionDetails>);
  const {addListener} = useWebsocket();

  useEffect(() => {
    addListener({
      action: SOCKET_ACTIONS.Deposit, update: (data) => {
        if (data.data.orderId !== orderId) return;
        mutate();
      }
    })
  }, [addListener, mutate, orderId])


  return {transaction: transaction?.data};
};
