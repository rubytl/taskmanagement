import { DropDownList } from "@progress/kendo-react-dropdowns";
import { GridFilterCellProps } from "@progress/kendo-react-grid";

interface DropDownListFilterProps extends GridFilterCellProps {
  data: Array<{ text: string; value: number }>;
}

export const DropDownListFilter = (props: DropDownListFilterProps) => {
  const hasValue =
    props.value !== null && props.value !== undefined && props.value !== "";

  const onChange = (event: any) => {
    const value = event.value !== null ? event.value.value : null;
    if (value != null) {
      props.onChange({
        value: value,
        operator: "eq",
        syntheticEvent: event.syntheticEvent,
      });
    } else {
      onClear(event);
    }
  };

  const onClear = (event: any) => {
    props.onChange({
      value: null,
      operator: "",
      syntheticEvent: event,
    });
  };

  return (
    <div className="k-filtercell">
      <DropDownList
        data={props.data}
        textField="text"
        dataItemKey="value"
        value={
          hasValue
            ? props.data.find((item) => item.value === props.value)
            : null
        }
        onChange={onChange}
        defaultItem={{
          text: "Select item",
          value: null,
        }}
      />
    </div>
  );
};
