## Assumptions
- The task is vague on purpose. Normally, it would require clarifying requirements. It seems contradictory that the requirements state both that the `/nft-stats` endpoint can return mocked data and that the MetaMask connect wallet function should be tested. We have two sources of truth (API and MetaMask), but since this is an interview task, I have chosen the more challenging approach.
- User needs to have installed MetaMask plugin in order to access the wallet.
- I am displaying the NFT count from the API, but the wallet information is real and comes from MetaMask.
- It was not specified which environment it should run on. I am running Linux and had to make some adjustments to make it work.
- A loading spinner is one of the requirements, so I am simulating that calling the NFT stats endpoint takes time to show that the spinner is actually working.