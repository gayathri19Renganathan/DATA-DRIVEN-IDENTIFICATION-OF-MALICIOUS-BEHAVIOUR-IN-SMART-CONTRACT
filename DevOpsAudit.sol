// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract DevOpsAudit {

    struct PipelineLog {
        string commitID;
        string developer;
        string buildStatus;
        string testStatus;
        string deployStatus;
        string artifactHash;
        uint256 timestamp;
    }

    PipelineLog[] public logs;

    event LogAdded(
        string commitID,
        string developer,
        string buildStatus,
        string testStatus,
        string deployStatus,
        string artifactHash,
        uint256 timestamp
    );

    function addLog(
        string memory _commitID,
        string memory _developer,
        string memory _buildStatus,
        string memory _testStatus,
        string memory _deployStatus,
        string memory _artifactHash
    ) public {
        PipelineLog memory newLog = PipelineLog(
            _commitID,
            _developer,
            _buildStatus,
            _testStatus,
            _deployStatus,
            _artifactHash,
            block.timestamp
        );

        logs.push(newLog);

        emit LogAdded(
            _commitID,
            _developer,
            _buildStatus,
            _testStatus,
            _deployStatus,
            _artifactHash,
            block.timestamp
        );
    }

    function getLogsCount() public view returns (uint256) {
        return logs.length;
    }

    function getLog(uint256 index) public view returns (
        string memory,
        string memory,
        string memory,
        string memory,
        string memory,
        string memory,
        uint256
    ) {
        PipelineLog memory log = logs[index];
        return (
            log.commitID,
            log.developer,
            log.buildStatus,
            log.testStatus,
            log.deployStatus,
            log.artifactHash,
            log.timestamp
        );
    }
}
