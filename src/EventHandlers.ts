/*
 * Please refer to https://docs.envio.dev for a thorough guide on all Envio indexer features
 */
import { DepositContract, DepositContract_DepositEvent } from "generated";

DepositContract.DepositEvent.handler(async ({ event, context }) => {
  const entity: DepositContract_DepositEvent = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    logIndex: event.logIndex,
    transactionHash: event.transaction.hash,
    timestamp: BigInt(event.block.timestamp),
    pubkey: event.params.pubkey,
    withdrawal_credentials: event.params.withdrawal_credentials,
    amount: event.params.amount,
    signature: event.params.signature,
    index: event.params.index,
  };

  context.DepositContract_DepositEvent.set(entity);
});
