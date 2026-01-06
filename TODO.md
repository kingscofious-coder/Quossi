# TODO: Implement Confirmation Flow per Product Spec

- [x] Add states for selectedMarket and selectedInstruments
- [x] Define marketInstruments object with FX, Metals, Crypto instruments
- [ ] Update steps to match spec: Market Selection (0), Instrument Selection (1), Trade Frequency (2), Risk-to-Reward (3), Stop-Loss Range (4), AI Review (5), Confirmation Summary (6), Generating (7), Results (8)
- [x] Implement Step 0: Market Selection (FX, Metals, Crypto)
- [x] Implement Step 1: Instrument Selection (up to 3 from selected market)
- [ ] Implement Step 2: Trade Frequency (sample size per instrument)
- [ ] Implement Step 3: Risk-to-Reward (1:2,3,4,5+ per instrument)
- [ ] Implement Step 4: Stop-Loss Range (min-max pips per instrument)
- [ ] Implement Step 5: AI Review & Validation (check constraints, flag issues)
- [ ] Implement Step 6: Confirmation Summary (per instrument parameters)
- [ ] Update Step 7: Generating (loading screen)
- [ ] Update Step 8: Results (per instrument metrics, combined portfolio)
- [ ] Update generateResults to work with selectedInstruments instead of hardcoded pairs
- [ ] Test the complete flow
