// SPDX-License-Identifier: MIT
pragma solidity ^0.8.2;

contract Traceability {

    struct Trace {
        uint256 timestamp;
        address actor;
        string location;
        string note;
        string hash; // ipfs / file hash
    }

    // productId => traces
    mapping(string => Trace[]) private productTraces;

    // =============================
    // EVENTS
    // =============================
    event TraceAdded(
        string productId,
        address actor,
        string location,
        string note,
        string hash,
        uint256 time
    );

    // =============================
    // ADD TRACE (WRITE)
    // =============================
    function addTrace(
        string memory productId,
        string memory location,
        string memory note,
        string memory hash
    ) public {

        productTraces[productId].push(
            Trace({
                timestamp: block.timestamp,
                actor: msg.sender,
                location: location,
                note: note,
                hash: hash
            })
        );

        emit TraceAdded(
            productId,
            msg.sender,
            location,
            note,
            hash,
            block.timestamp
        );
    }

    // =============================
    // GET ALL TRACES
    // =============================
    function getTrace(string memory productId)
        public
        view
        returns (Trace[] memory)
    {
        return productTraces[productId];
    }

    // =============================
    // COUNT
    // =============================
    function getTraceCount(string memory productId)
        public
        view
        returns (uint256)
    {
        return productTraces[productId].length;
    }
}
