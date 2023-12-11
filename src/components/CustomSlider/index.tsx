import React, { useState, useEffect, useCallback } from "react";

interface CustomSliderProps {
  setNumber?: (num: number) => void;
  number: number;
  sliderKey: string; // Unique key for each slider
}

const CustomSlider: React.FC<CustomSliderProps> = ({ setNumber, number, sliderKey }) => {
  const min = 1;
  const max = 200;
  const cur = number;
  const [value, setValue] = useState(cur);

  const asMoney = useCallback((value: number): string => {
    // Map the value from the range 1-200 to -100-100
    const mappedValue = -100 + ((value - min) * 200) / (max - min);
    const formattedValue = parseInt(mappedValue.toFixed(2));
    // eslint-disable-next-line no-compare-neg-zero
    return formattedValue === -0 ? "0" : formattedValue.toLocaleString('en-US', {
      maximumFractionDigits: 2,
    });
  }, [min, max]);

  const generateBackground = useCallback((): string | undefined => {
    if (value === 1) {
      return undefined;
    }

    const percentage = ((value - min) / (max - min)) * 100;
    return `linear-gradient(to right, #ffba86, #ffba86 ${percentage}%, #d3edff ${percentage}%, #dee1e2 100%)`;
  },[max, min, value]);

  const updateSlider = useCallback((newValue: number): void => {
        setValue(newValue);
    setNumber && setNumber(newValue);
  },[setNumber]);

  useEffect(() => {
    const rangeElement = document.querySelector(`.range-${sliderKey} input[type="range"]`) as HTMLInputElement;
    const valueElement = document.querySelector(`.range-${sliderKey} .range__value span`) as HTMLElement;

    if (rangeElement && valueElement) {
      rangeElement.setAttribute('min', min.toString());
      rangeElement.setAttribute('max', max.toString());
      rangeElement.value = value.toString();
      valueElement.innerHTML = asMoney(value);
      rangeElement.style.background = generateBackground() || '';

      rangeElement.addEventListener('input', () => {
        const newValue = parseFloat(rangeElement.value);
        valueElement.innerHTML = asMoney(newValue);
        updateSlider(newValue);
      });
    }

    return () => {
      rangeElement?.removeEventListener('input', () => {
        /* Cleanup function */
      });
    };
  }, [min, max, value, asMoney, generateBackground, updateSlider, sliderKey]);

  return (
    <div className={`slider-container range-${sliderKey}`}>
      <form className="range">
        <div className="form-group range__slider">
          <input type="range" min={min} max={max} step="1" />
        </div>
        <div className="form-group range__value">
          <span>{asMoney(value)}</span>
        </div>
      </form>
    </div>
  );
};

export default CustomSlider;
