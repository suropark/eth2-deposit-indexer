import assert from "assert";
import pkg from "generated";
const { TestHelpers } = pkg;
const { MockDb, DepositContract } = TestHelpers;

describe("DepositContract contract DepositEvent event tests", () => {
  // Create mock db
  const mockDb = MockDb.createMockDb();

  // Creating mock for DepositContract contract DepositEvent event
  const event = DepositContract.DepositEvent.createMockEvent({
    /* It mocks event fields with default values. You can overwrite them if you need */
  });

  it("DepositContract_DepositEvent is created correctly", async () => {
    // Processing the event
    const mockDbUpdated = await DepositContract.DepositEvent.processEvent({
      event,
      mockDb,
    });

    // Getting the actual entity from the mock database
    let actualDepositContractDepositEvent =
      mockDbUpdated.entities.DepositContract_DepositEvent.get(
        `${event.chainId}_${event.block.number}_${event.logIndex}`
      );

    // Creating the expected entity
    const expectedDepositContractDepositEvent = {
      id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
      pubkey: event.params.pubkey,
      withdrawal_credentials: event.params.withdrawal_credentials,
      amount: event.params.amount,
      signature: event.params.signature,
      index: event.params.index,
    };
    // Asserting that the entity in the mock database is the same as the expected entity
    assert.deepEqual(
      actualDepositContractDepositEvent,
      expectedDepositContractDepositEvent,
      "Actual DepositContractDepositEvent should be the same as the expectedDepositContractDepositEvent"
    );
  });
});
