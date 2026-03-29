const DevOpsAudit = artifacts.require("DevOpsAudit");

module.exports = function (deployer) {
  deployer.deploy(DevOpsAudit);
};
