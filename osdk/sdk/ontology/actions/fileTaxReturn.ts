import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileTaxReturn {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastFilingDate: {
      displayName: 'LastFilingDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    taxFilingFrequency: {
      displayName: 'TaxFilingFrequency';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxpayerIdNumber: {
      displayName: 'TaxpayerIdNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vatRegistrationStatus: {
      displayName: 'VatRegistrationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a tax filing event and updates the compliance score and last filing date.
   */
  export interface Params {
    readonly complianceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastFilingDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly taxFilingFrequency: ActionParam.PrimitiveType<'string'>;

    readonly taxpayerIdNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vatRegistrationStatus: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a tax filing event and updates the compliance score and last filing date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileTaxReturn.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileTaxReturn.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a tax filing event and updates the compliance score and last filing date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [complianceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastFilingDate]
 * @param {ActionParam.PrimitiveType<"string">} taxFilingFrequency
 * @param {ActionParam.PrimitiveType<"string">} taxpayerIdNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vatRegistrationStatus
 */
export interface fileTaxReturn extends ActionDefinition<fileTaxReturn.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileTaxReturn';
    description: 'Records a tax filing event and updates the compliance score and last filing date.';
    displayName: 'File Tax Return';
    modifiedEntities: {
      TaxpayerObligation: {
        created: true;
        modified: false;
      };
    };
    parameters: fileTaxReturn.ParamsDefinition;
    rid: 'ri.action.file-tax-return';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-tax-return';

    signatures: fileTaxReturn.Signatures;
  };
  apiName: 'fileTaxReturn';
  type: 'action';
  unsanitizedApiName: 'file-tax-return';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileTaxReturn: fileTaxReturn = {
  apiName: 'fileTaxReturn',
  type: 'action',
  unsanitizedApiName: 'file-tax-return',
  osdkMetadata: $osdkMetadata,
};
